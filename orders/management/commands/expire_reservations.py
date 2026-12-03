from datetime import timedelta

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from orders.inventory import cancel_order
from orders.models import Order


class Command(BaseCommand):
    help = 'Cancel old unpaid reservations without external payment attempts.'

    def add_arguments(self, parser):
        parser.add_argument('--hours', type=int, default=24)

    def handle(self, *args, **options):
        hours = options['hours']
        if hours < 1:
            raise CommandError('--hours must be at least 1')
        cutoff = timezone.now() - timedelta(hours=hours)
        candidates = Order.objects.filter(status=Order.Status.PENDING, is_paid=False,
                                          stock_reserved=True, created_at__lt=cutoff)
        cancelled = skipped = 0
        for order_id in candidates.values_list('pk', flat=True).iterator():
            with transaction.atomic():
                order = Order.objects.select_for_update().get(pk=order_id)
                if (order.status != Order.Status.PENDING or order.is_paid or
                        not order.stock_reserved or order.created_at >= cutoff):
                    continue
                # Never release stock while a gateway payment might still settle.
                if order.payment_attempts.exclude(external_id__isnull=True).exclude(external_id='').exists():
                    skipped += 1
                    continue
                cancel_order(order.pk, order.user)
                cancelled += 1
        self.stdout.write(f'Cancelled {cancelled}; {skipped} require payment reconciliation.')
