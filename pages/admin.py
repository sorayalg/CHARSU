from django.contrib import admin
from django import forms
from django.db import transaction

from .models import Ticket, TicketMessage, TicketEvent
from .ticket_services import update_ticket


class TicketAdminForm(forms.ModelForm):
    reply = forms.CharField(label='Reply to customer / پاسخ به مشتری', required=False,
                           max_length=4000, widget=forms.Textarea(attrs={'rows': 6}),
                           help_text='Replies are visible to the customer. Reopen a closed ticket before replying. / پاسخ برای مشتری نمایش داده می‌شود؛ تیکت بسته را ابتدا باز کنید.')

    class Meta:
        model = Ticket
        fields = ['status', 'priority']

    def clean(self):
        data = super().clean()
        if data.get('reply') and self.instance.status == Ticket.Status.CLOSED:
            self.add_error('reply', 'Reopen and save this ticket before replying. / ابتدا تیکت را باز و ذخیره کنید.')
        return data


class MessageInline(admin.StackedInline):
    model = TicketMessage
    fields = ['author', 'is_staff_reply', 'body', 'created_at']
    readonly_fields = fields
    extra = 0
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False

    def has_change_permission(self, request, obj=None):
        return False


class EventInline(admin.TabularInline):
    model = TicketEvent
    fields = ['actor', 'previous_status', 'status', 'created_at']
    readonly_fields = fields
    extra = 0
    can_delete = False

    def has_add_permission(self, request, obj=None):
        return False

    def has_change_permission(self, request, obj=None):
        return False


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    form = TicketAdminForm
    list_display = ['subject', 'reference', 'user', 'status', 'priority', 'category', 'updated_at']
    list_filter = ['status', 'priority', 'category']
    search_fields = ['subject', 'reference', 'user__username', 'user__email']
    readonly_fields = ['reference', 'user', 'subject', 'category', 'created_at', 'updated_at', 'closed_at']
    fields = ['reference', 'user', 'subject', 'category', 'status', 'priority',
              'created_at', 'updated_at', 'closed_at', 'reply']
    inlines = [MessageInline, EventInline]
    actions = None
    save_on_top = True

    def has_add_permission(self, request):
        return False

    def get_object(self, request, object_id, from_field=None):
        obj = super().get_object(request, object_id, from_field)
        if obj is not None and request.method == 'POST':
            return Ticket.objects.select_for_update().get(pk=obj.pk)
        return obj

    def has_delete_permission(self, request, obj=None):
        return False

    @transaction.atomic
    def save_model(self, request, obj, form, change):
        # Keep concurrent customer messages from being overwritten by a stale
        # admin page. An unchanged status lets replies choose the next state.
        ticket = update_ticket(obj.pk, request.user, staff=True,
                               body=form.cleaned_data.get('reply', ''),
                               status=obj.status if 'status' in form.changed_data else None,
                               priority=obj.priority if 'priority' in form.changed_data else None)
        obj.status, obj.closed_at, obj.updated_at = ticket.status, ticket.closed_at, ticket.updated_at
