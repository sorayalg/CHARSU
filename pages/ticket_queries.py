from django.core.paginator import Paginator
from django.db.models import Count
from django.utils.translation import get_language

from .models import Ticket


def customer_ticket_context(request, *, page_size=15):
    tickets = Ticket.objects.filter(user=request.user)
    counts = dict(tickets.values_list('status').annotate(total=Count('pk')))
    total = sum(counts.values())
    status = request.GET.get('status', '')
    if status not in Ticket.Status.values:
        status = ''
    sort = request.GET.get('sort', 'updated')
    ordering = {'updated': ('-updated_at', '-pk'), 'newest': ('-created_at', '-pk'),
                'oldest': ('created_at', 'pk')}
    if sort not in ordering:
        sort = 'updated'
    fa = get_language() == 'fa'
    tabs = [{'value': '', 'label': 'همه' if fa else 'All', 'count': total}]
    for value, label in Ticket.Status.choices:
        if value == Ticket.Status.WAITING_CUSTOMER:
            label = 'Waiting for you / منتظر پاسخ شما'
        elif value == Ticket.Status.WAITING_SUPPORT:
            label = 'Waiting for support / منتظر پاسخ پشتیبانی'
        tabs.append({'value': value, 'label': label.split(' / ')[1 if fa else 0],
                     'count': counts.get(value, 0)})
    if status:
        tickets = tickets.filter(status=status)
    tickets = tickets.annotate(message_count=Count('messages')).order_by(*ordering[sort])
    return {
        'page_obj': Paginator(tickets, page_size).get_page(request.GET.get('page')),
        'ticket_count': total, 'status_tabs': tabs, 'selected_status': status, 'selected_sort': sort,
    }
