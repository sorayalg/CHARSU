"""Ticket transitions serialize replies and retain an audit of status changes."""
from django.core.exceptions import PermissionDenied, ValidationError
from django.db import transaction
from django.utils import timezone

from .models import Ticket, TicketMessage, TicketEvent


def _set_status(ticket, actor, status):
    if ticket.status != status:
        TicketEvent.objects.create(ticket=ticket, actor=actor,
                                   previous_status=ticket.status, status=status)
        ticket.status = status
        ticket.closed_at = timezone.now() if status == Ticket.Status.CLOSED else None


@transaction.atomic
def create_ticket(user, *, subject, category, body):
    if not user.is_authenticated:
        raise PermissionDenied
    ticket = Ticket(user=user, subject=subject.strip(), category=category)
    ticket.full_clean()
    message = TicketMessage(ticket=ticket, author=user, body=body.strip())
    message.full_clean(exclude=['ticket'])
    ticket.save()
    message.save()
    TicketEvent.objects.create(ticket=ticket, actor=user, status=ticket.status)
    return ticket


@transaction.atomic
def update_ticket(ticket_id, actor, *, body='', action=None, status=None, priority=None, staff=False):
    ticket = Ticket.objects.select_for_update().get(pk=ticket_id)
    if staff:
        if not actor.is_active or not actor.is_staff or not actor.has_perm('pages.change_ticket'):
            raise PermissionDenied
    elif ticket.user_id != actor.pk:
        raise PermissionDenied
    body = body.strip()
    if not staff and (status is not None or priority is not None):
        raise PermissionDenied
    if action == 'close':
        _set_status(ticket, actor, Ticket.Status.CLOSED)
    elif action == 'reopen':
        if ticket.status != Ticket.Status.CLOSED:
            raise ValidationError('Only closed tickets can be reopened.')
        _set_status(ticket, actor, Ticket.Status.OPEN)
    elif action is not None:
        raise ValidationError('Invalid ticket action.')
    elif body:
        if ticket.status == Ticket.Status.CLOSED:
            raise ValidationError('Reopen the ticket before replying.')
        message = TicketMessage(ticket=ticket, author=actor, body=body, is_staff_reply=staff)
        message.full_clean()
        message.save()
        _set_status(ticket, actor, Ticket.Status.WAITING_CUSTOMER if staff else Ticket.Status.WAITING_SUPPORT)
    elif not staff:
        raise ValidationError('Write a message before sending.')
    if staff and status is not None:
        # A reply normally hands the conversation to the customer. An explicit
        # status change (including close) overrides that default.
        if status not in Ticket.Status.values:
            raise ValidationError('Invalid status.')
        _set_status(ticket, actor, status)
    if priority is not None:
        if priority not in Ticket.Priority.values:
            raise ValidationError('Invalid priority.')
        ticket.priority = priority
    ticket.save(update_fields=['status', 'closed_at', 'priority', 'updated_at'])
    return ticket
