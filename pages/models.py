import uuid

from django.conf import settings
from django.db import models
from django.urls import reverse


class Ticket(models.Model):
    class Status(models.TextChoices):
        OPEN = 'open', 'Open / باز'
        WAITING_SUPPORT = 'waiting_support', 'Waiting for support / در انتظار پاسخ پشتیبانی'
        WAITING_CUSTOMER = 'waiting_customer', 'Waiting for customer / در انتظار پاسخ مشتری'
        CLOSED = 'closed', 'Closed / بسته'

    class Category(models.TextChoices):
        GENERAL = 'general', 'General / عمومی'
        ORDER = 'order', 'Order / سفارش'
        PAYMENT = 'payment', 'Payment / پرداخت'
        PRODUCT = 'product', 'Product / محصول'

    class Priority(models.TextChoices):
        NORMAL = 'normal', 'Normal / عادی'
        HIGH = 'high', 'High / فوری'

    reference = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='tickets')
    subject = models.CharField(max_length=160)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.GENERAL)
    priority = models.CharField(max_length=10, choices=Priority.choices, default=Priority.NORMAL)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.WAITING_SUPPORT, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True, db_index=True)
    closed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-updated_at', '-pk']
        verbose_name = 'Support ticket / تیکت پشتیبانی'
        verbose_name_plural = 'Support tickets / تیکت‌های پشتیبانی'

    def __str__(self):
        return f'{self.reference} — {self.subject}'

    def get_absolute_url(self):
        return reverse('ticket_detail', kwargs={'reference': self.reference})

    @property
    def status_fa(self):
        return dict(open='باز', waiting_support='در انتظار پاسخ پشتیبانی',
                    waiting_customer='در انتظار پاسخ شما', closed='بسته')[self.status]

    @property
    def status_en(self):
        return dict(open='Open', waiting_support='Waiting for support',
                    waiting_customer='Waiting for your reply', closed='Closed')[self.status]


class TicketMessage(models.Model):
    ticket = models.ForeignKey(Ticket, on_delete=models.CASCADE, related_name='messages')
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    body = models.TextField(max_length=4000)
    is_staff_reply = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at', 'pk']

    def __str__(self):
        return f'{self.author} — {self.created_at}'


class TicketEvent(models.Model):
    ticket = models.ForeignKey(Ticket, on_delete=models.CASCADE, related_name='events')
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    previous_status = models.CharField(max_length=20, choices=Ticket.Status.choices, blank=True)
    status = models.CharField(max_length=20, choices=Ticket.Status.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at', 'pk']
