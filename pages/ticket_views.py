from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.core.exceptions import ValidationError
from django.core.paginator import Paginator
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.translation import get_language
from django.views.decorators.http import require_http_methods

from .models import Ticket
from .ticket_forms import TicketReplyForm
from .ticket_services import update_ticket


@login_required
@require_http_methods(['GET'])
def ticket_list(request):
    tickets = Ticket.objects.filter(user=request.user)
    status = request.GET.get('status', '')
    if status in Ticket.Status.values:
        tickets = tickets.filter(status=status)
    else:
        status = ''
    fa = get_language() == 'fa'
    statuses = [(value, label.split(' / ')[1 if fa else 0]) for value, label in Ticket.Status.choices]
    return render(request, 'pages/tickets/list.html', {
        'page_obj': Paginator(tickets, 15).get_page(request.GET.get('page')),
        'selected_status': status, 'statuses': statuses,
    })


@login_required
@require_http_methods(['GET', 'POST'])
def ticket_detail(request, reference):
    ticket = get_object_or_404(Ticket, reference=reference, user=request.user)
    form = TicketReplyForm()
    error = ''
    if request.method == 'POST':
        action = request.POST.get('action', 'reply')
        form = TicketReplyForm(request.POST) if action == 'reply' else TicketReplyForm()
        if action in ('close', 'reopen') or (action == 'reply' and form.is_valid()):
            try:
                update_ticket(ticket.pk, request.user,
                              body=form.cleaned_data['body'] if action == 'reply' else '',
                              action=None if action == 'reply' else action)
            except ValidationError:
                error = ('وضعیت تیکت تغییر کرده است. برای پاسخ، ابتدا تیکت را باز کنید.'
                         if get_language() == 'fa' else
                         'The ticket status has changed. Reopen a closed ticket before replying.')
                ticket.refresh_from_db()
            else:
                messages.success(request, 'تیکت به‌روز شد.' if get_language() == 'fa' else 'Ticket updated.')
                return redirect(ticket)
        elif action != 'reply':
            error = 'درخواست نامعتبر است.' if get_language() == 'fa' else 'Invalid action.'
    return render(request, 'pages/tickets/detail.html', {
        'ticket': ticket, 'thread': ticket.messages.select_related('author'),
        'form': form, 'ticket_error': error,
    })
