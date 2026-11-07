from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.core.exceptions import PermissionDenied, ValidationError
from django.test import Client, TestCase, TransactionTestCase, skipUnlessDBFeature
from django.urls import reverse

from .models import Ticket, TicketMessage
from .ticket_services import create_ticket, update_ticket


class TicketTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.customer = get_user_model().objects.create_user('ticket-buyer', password='test-password')
        cls.other = get_user_model().objects.create_user('other-buyer')
        cls.staff = get_user_model().objects.create_superuser('support-admin', 'admin@example.com', 'test-password')

    def setUp(self):
        self.client.force_login(self.customer)
        self.ticket = create_ticket(self.customer, subject='Delivery question', category='order', body='Where is my order?')

    def test_contact_creates_ticket_and_first_message(self):
        response = self.client.post(reverse('contactus'), {
            'subject': 'Payment question', 'category': 'payment', 'body': 'Please check my payment.',
            'user': self.other.pk, 'status': 'closed', 'priority': 'high',
        })
        ticket = Ticket.objects.get(subject='Payment question')
        self.assertRedirects(response, ticket.get_absolute_url())
        self.assertEqual(ticket.user, self.customer)
        self.assertEqual(ticket.status, Ticket.Status.WAITING_SUPPORT)
        self.assertEqual(ticket.priority, Ticket.Priority.NORMAL)
        self.assertEqual(ticket.messages.get().body, 'Please check my payment.')
        self.assertEqual(ticket.events.count(), 1)

    def test_contact_validates_input_without_creating_partial_ticket(self):
        for body in ('   ', 'x' * 4001):
            with self.subTest(body_length=len(body)):
                response = self.client.post(reverse('contactus'), {'subject': 'Question', 'category': 'general', 'body': body})
                self.assertEqual(response.status_code, 200)
                self.assertTrue(response.context['ticket_form'].errors)
        self.assertEqual(Ticket.objects.count(), 1)

    def test_contact_shows_five_latest_tickets_and_total_for_current_customer_only(self):
        foreign = create_ticket(self.other, subject='Private foreign ticket', category='general', body='Private')
        own = [create_ticket(self.customer, subject=f'Contact ticket {i}', category='general', body='Help') for i in range(6)]
        response = self.client.get(reverse('contactus'))
        self.assertEqual(response.context['ticket_count'], 7)
        self.assertEqual(list(response.context['recent_tickets']), list(reversed(own[1:])))
        self.assertContains(response, reverse('ticket_list'))
        self.assertContains(response, own[-1].get_absolute_url())
        self.assertNotContains(response, foreign.subject)
        self.assertNotContains(response, own[0].subject)
        self.assertNotContains(response, self.ticket.subject)
        update_ticket(self.ticket.pk, self.staff, staff=True, body='New support reply')
        response = self.client.get(reverse('contactus'))
        self.assertEqual(response.context['recent_tickets'][0], self.ticket)
        self.assertContains(response, 'Waiting for your reply')

    def test_contact_history_has_empty_state_and_does_not_leak_to_guests(self):
        self.client.force_login(self.other)
        response = self.client.get(reverse('contactus'))
        self.assertContains(response, "You haven't submitted a ticket yet.")
        self.client.logout()
        response = self.client.get(reverse('contactus'))
        self.assertNotContains(response, 'my-tickets-title')
        self.assertNotContains(response, self.ticket.subject)

    def test_anonymous_users_can_read_contact_but_cannot_create_or_read_tickets(self):
        self.client.logout()
        self.assertContains(self.client.get(reverse('contactus')), 'Sign in to contact support')
        for url in (reverse('ticket_list'), self.ticket.get_absolute_url()):
            self.assertEqual(self.client.get(url).status_code, 302)
        self.assertEqual(self.client.post(reverse('contactus'), {'subject': 'Spam'}).status_code, 302)
        self.assertEqual(Ticket.objects.count(), 1)

    def test_owner_isolation_for_lists_reads_and_mutations(self):
        self.client.force_login(self.other)
        self.assertNotContains(self.client.get(reverse('ticket_list')), self.ticket.subject)
        self.assertEqual(self.client.get(self.ticket.get_absolute_url()).status_code, 404)
        for data in ({'action': 'reply', 'body': 'Intrusion'}, {'action': 'close'}, {'action': 'reopen'}):
            self.assertEqual(self.client.post(self.ticket.get_absolute_url(), data).status_code, 404)
        self.assertEqual(self.ticket.messages.count(), 1)

    def test_staff_reply_then_customer_reply_sets_waiting_states(self):
        update_ticket(self.ticket.pk, self.staff, staff=True, body='We are checking.')
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.WAITING_CUSTOMER)
        response = self.client.get(self.ticket.get_absolute_url())
        self.assertContains(response, 'CHARSU support')
        self.assertContains(response, 'We are checking.')
        self.assertTrue(self.ticket.messages.last().is_staff_reply)
        response = self.client.post(self.ticket.get_absolute_url(), {'action': 'reply', 'body': 'Thank you.'})
        self.assertRedirects(response, self.ticket.get_absolute_url())
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.WAITING_SUPPORT)
        self.assertFalse(self.ticket.messages.last().is_staff_reply)
        self.assertEqual(self.ticket.events.count(), 3)

    def test_close_reject_reply_and_reopen(self):
        self.client.post(self.ticket.get_absolute_url(), {'action': 'close'})
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.CLOSED)
        self.assertIsNotNone(self.ticket.closed_at)
        self.client.post(self.ticket.get_absolute_url(), {'action': 'reply', 'body': 'Hidden reply'})
        self.assertEqual(self.ticket.messages.count(), 1)
        self.client.post(self.ticket.get_absolute_url(), {'action': 'reopen'})
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.OPEN)
        self.assertIsNone(self.ticket.closed_at)
        self.client.post(self.ticket.get_absolute_url(), {'action': 'reply', 'body': 'One more question'})
        self.assertEqual(self.ticket.messages.count(), 2)

    def test_reads_do_not_change_status_or_add_messages(self):
        self.client.get(self.ticket.get_absolute_url())
        self.client.get(self.ticket.get_absolute_url(), {'action': 'close'})
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.WAITING_SUPPORT)
        self.assertEqual(self.ticket.events.count(), 1)

    def test_csrf_required_for_creation_and_replies(self):
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.customer)
        self.assertEqual(client.post(reverse('contactus'), {'subject': 'No CSRF'}).status_code, 403)
        self.assertEqual(client.post(self.ticket.get_absolute_url(), {'action': 'close'}).status_code, 403)

    def test_customer_cannot_impersonate_staff_or_change_priority(self):
        with self.assertRaises(PermissionDenied):
            update_ticket(self.ticket.pk, self.customer, staff=True, body='Forged')
        with self.assertRaises(PermissionDenied):
            update_ticket(self.ticket.pk, self.customer, priority='high')
        self.client.post(self.ticket.get_absolute_url(), {
            'action': 'reply', 'body': 'A customer message', 'is_staff_reply': '1', 'status': 'closed',
        })
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.status, Ticket.Status.WAITING_SUPPORT)
        self.assertFalse(self.ticket.messages.last().is_staff_reply)

    def test_invalid_actions_and_blank_replies_are_not_saved(self):
        for data in ({'action': 'delete'}, {'action': 'reply', 'body': ' '}, {'action': 'reply', 'body': 'x' * 4001}):
            self.assertEqual(self.client.post(self.ticket.get_absolute_url(), data).status_code, 200)
        self.assertEqual(self.ticket.messages.count(), 1)

    def test_messages_are_escaped_and_persian_forms_render(self):
        update_ticket(self.ticket.pk, self.customer, body='<script>alert(1)</script>')
        response = self.client.get(self.ticket.get_absolute_url())
        self.assertContains(response, '&lt;script&gt;')
        self.assertNotContains(response, '<script>alert(1)</script>')
        self.client.cookies['django_language'] = 'fa'
        self.assertContains(self.client.get(reverse('contactus')), 'ثبت تیکت')
        self.assertContains(self.client.get(self.ticket.get_absolute_url()), 'در انتظار پاسخ پشتیبانی')

    def test_filter_and_pagination_keep_tickets_private(self):
        update_ticket(self.ticket.pk, self.customer, action='close')
        response = self.client.get(reverse('ticket_list'), {'status': 'open'})
        self.assertNotContains(response, self.ticket.subject)
        response = self.client.get(reverse('ticket_list'), {'status': 'closed'})
        self.assertContains(response, self.ticket.subject)
        for index in range(16):
            create_ticket(self.customer, subject=f'Question {index}', category='general', body='Help')
        response = self.client.get(reverse('ticket_list'))
        self.assertEqual(len(response.context['page_obj']), 15)
        self.assertEqual(response.context['page_obj'].paginator.count, 17)

    def test_dashboard_counts_and_message_totals_are_scoped_to_customer(self):
        create_ticket(self.other, subject='Another customer', category='general', body='Private')
        update_ticket(self.ticket.pk, self.staff, staff=True, body='A support reply')
        for name in ('contactus', 'ticket_list'):
            response = self.client.get(reverse(name), {'status': 'waiting_customer'})
            counts = {tab['value']: tab['count'] for tab in response.context['status_tabs']}
            self.assertEqual(counts[''], 1)
            self.assertEqual(counts['waiting_customer'], 1)
            self.assertEqual(counts['waiting_support'], 0)
            self.assertEqual(response.context['page_obj'][0].message_count, 2)
            self.assertContains(response, '2 messages')
            self.assertNotContains(response, 'Another customer')

    def test_dashboard_sorting_and_filtering_work_on_contact_and_full_list(self):
        newer = create_ticket(self.customer, subject='Newer ticket', category='general', body='Question')
        update_ticket(self.ticket.pk, self.staff, staff=True, body='Recent activity')
        for name in ('contactus', 'ticket_list'):
            for sort, expected in [('newest', newer), ('oldest', self.ticket), ('updated', self.ticket), ('invalid', self.ticket)]:
                with self.subTest(page=name, sort=sort):
                    response = self.client.get(reverse(name), {'sort': sort})
                    self.assertEqual(response.context['page_obj'][0], expected)
            response = self.client.get(reverse(name), {'sort': 'oldest', 'status': 'waiting_support'})
            self.assertEqual(list(response.context['page_obj']), [newer])
            self.assertContains(response, 'status=waiting_support&amp;sort=oldest')
        response = self.client.post(reverse('contactus'), {'subject': '', 'category': 'general', 'body': ''})
        self.assertContains(response, 'id="new-ticket" open')

    def admin_post(self, **overrides):
        url = reverse('admin:pages_ticket_change', args=[self.ticket.pk])
        response = self.client.get(url)
        self.assertEqual(response.status_code, 200)
        self.ticket.refresh_from_db()
        data = {'status': self.ticket.status, 'priority': self.ticket.priority, 'reply': '', '_save': 'Save'}
        for inline in response.context['inline_admin_formsets']:
            formset = inline.formset
            data.update({f'{formset.prefix}-TOTAL_FORMS': formset.total_form_count(),
                         f'{formset.prefix}-INITIAL_FORMS': formset.initial_form_count(),
                         f'{formset.prefix}-MIN_NUM_FORMS': 0,
                         f'{formset.prefix}-MAX_NUM_FORMS': 1000})
            for index, form in enumerate(formset.initial_forms):
                data[f'{formset.prefix}-{index}-id'] = form.instance.pk
        data.update(overrides)
        return self.client.post(url, data)

    def test_admin_can_reply_change_priority_and_close_with_history(self):
        self.client.force_login(self.staff)
        response = self.admin_post(reply='Your parcel is on its way.', priority='high')
        self.assertEqual(response.status_code, 302)
        self.ticket.refresh_from_db()
        self.assertEqual(self.ticket.priority, 'high')
        self.assertEqual(self.ticket.status, Ticket.Status.WAITING_CUSTOMER)
        message = self.ticket.messages.last()
        self.assertEqual(message.author, self.staff)
        self.assertTrue(message.is_staff_reply)
        self.assertEqual(self.admin_post(status='closed').status_code, 302)
        self.ticket.refresh_from_db()
        self.assertIsNotNone(self.ticket.closed_at)
        self.assertEqual(self.ticket.events.last().status, 'closed')
        self.assertEqual(self.admin_post(reply='Not allowed while closed').status_code, 200)
        self.assertEqual(self.ticket.messages.count(), 2)

    def test_staff_needs_explicit_ticket_change_permission(self):
        employee = get_user_model().objects.create_user('limited-staff', is_staff=True)
        with self.assertRaises(PermissionDenied):
            update_ticket(self.ticket.pk, employee, staff=True, body='Not authorized')
        employee.user_permissions.add(Permission.objects.get(codename='view_ticket'))
        self.client.force_login(employee)
        response = self.client.get(reverse('admin:pages_ticket_change', args=[self.ticket.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.client.post(reverse('admin:pages_ticket_change', args=[self.ticket.pk]), {}).status_code, 403)

    def test_service_rejects_invalid_message_atomically(self):
        with self.assertRaises(ValidationError):
            create_ticket(self.customer, subject='Question', category='general', body=' ')
        self.assertEqual(Ticket.objects.count(), 1)
        with self.assertRaises(ValidationError):
            update_ticket(self.ticket.pk, self.staff, staff=True, body='Reply', status='invalid')
        self.assertEqual(TicketMessage.objects.count(), 1)


class ConcurrentTicketTests(TransactionTestCase):
    @skipUnlessDBFeature('has_select_for_update')
    def test_simultaneous_replies_preserve_both_messages_and_final_state(self):
        from concurrent.futures import ThreadPoolExecutor
        from threading import Barrier
        from django.db import connections

        customer = get_user_model().objects.create_user('concurrent-customer')
        staff = get_user_model().objects.create_superuser('concurrent-agent', 'agent@example.com', 'test-password')
        ticket = create_ticket(customer, subject='Concurrent replies', category='general', body='Initial message')
        barrier = Barrier(2)

        def reply(user_id, is_staff):
            try:
                actor = get_user_model().objects.get(pk=user_id)
                barrier.wait(timeout=10)
                update_ticket(ticket.pk, actor, body='Support reply' if is_staff else 'Customer reply', staff=is_staff)
            finally:
                connections.close_all()

        with ThreadPoolExecutor(max_workers=2) as pool:
            futures = [pool.submit(reply, customer.pk, False), pool.submit(reply, staff.pk, True)]
            for future in futures:
                future.result(timeout=20)
        ticket.refresh_from_db()
        self.assertEqual(ticket.messages.count(), 3)
        expected = Ticket.Status.WAITING_CUSTOMER if ticket.messages.last().is_staff_reply else Ticket.Status.WAITING_SUPPORT
        self.assertEqual(ticket.status, expected)
        self.assertEqual(ticket.events.last().status, expected)
