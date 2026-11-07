from django.contrib import admin
from .models import Order , OrderItem
from django.core.exceptions import ValidationError
from django.contrib import messages
from django.utils import timezone
from .inventory import cancel_order

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    fields = ['order', 'product','quantity','unit_price',]
    extra = 0
    readonly_fields = fields

    def has_add_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'status', 'is_paid', 'total_price', 'shipping_method', 'tracking_code']
    list_filter = ['status', 'is_paid', 'shipping_method']
    search_fields = ['=id', 'user__username', 'tracking_code']
    readonly_fields = ['user', 'is_paid', 'status', 'subtotal', 'shipping_cost', 'discount', 'total_price',
                       'shipping_fee_toman', 'payment_provider', 'authority', 'ref_id', 'shipped_at', 'created_at', 'updated_at']
    actions = ['mark_processing', 'mark_shipped', 'mark_delivered', 'cancel_unpaid']
    inlines = [OrderItemInline]
    fieldsets = [
        ('ارسال و رهگیری سفارش / Shipping and tracking', {
            'fields': ['status', 'is_paid', 'shipping_method', 'tracking_code', 'shipped_at'],
            'description': 'کد رهگیری را وارد و ذخیره کنید. برای تغییر مرحله ارسال، به فهرست سفارش‌ها برگردید، سفارش را انتخاب کنید و از منوی عملیات استفاده کنید.',
        }),
        ('اطلاعات مشتری / Customer', {
            'fields': ['user', 'first_name', 'last_name', 'email', 'phone'],
        }),
        ('نشانی تحویل / Delivery address', {
            'fields': ['country', 'city', 'address', 'postal_code'],
        }),
        ('مبالغ و پرداخت / Payment', {
            'fields': ['subtotal', 'shipping_cost', 'shipping_fee_toman', 'discount', 'total_price',
                       'payment_provider', 'authority', 'ref_id'],
        }),
        ('تاریخ‌ها / Dates', {'fields': ['created_at', 'updated_at']}),
    ]

    def get_form(self, request, obj=None, **kwargs):
        form = super().get_form(request, obj, **kwargs)
        if 'tracking_code' in form.base_fields:
            form.base_fields['tracking_code'].label = 'کد رهگیری مرسوله / Tracking code'
            form.base_fields['tracking_code'].help_text = 'کد ارائه‌شده توسط شرکت حمل‌ونقل؛ پس از ذخیره برای مشتری نمایش داده می‌شود.'
        if 'shipping_method' in form.base_fields:
            form.base_fields['shipping_method'].label = 'روش ارسال / Shipping method'
        return form

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    @admin.action(description='آماده‌سازی سفارش پرداخت‌شده / Mark as processing')
    def mark_processing(self, request, queryset):
        queryset.filter(is_paid=True, status=Order.Status.PAID).update(status=Order.Status.PROCESSING, updated_at=timezone.now())

    @admin.action(description='ارسال شد (نیازمند کد رهگیری) / Mark as shipped')
    def mark_shipped(self, request, queryset):
        count = queryset.filter(is_paid=True, status=Order.Status.PROCESSING).exclude(tracking_code='').update(
            status=Order.Status.SHIPPED, shipped_at=timezone.now(), updated_at=timezone.now())
        self.message_user(request, f'{count} orders marked as shipped. A tracking code is required.')

    @admin.action(description='تحویل داده شد / Mark as delivered')
    def mark_delivered(self, request, queryset):
        queryset.filter(is_paid=True, status=Order.Status.SHIPPED).update(status=Order.Status.DELIVERED, updated_at=timezone.now())

    @admin.action(description='لغو سفارش پرداخت‌نشده و آزادسازی موجودی / Cancel unpaid')
    def cancel_unpaid(self, request, queryset):
        for order in queryset:
            try:
                cancel_order(order.pk, order.user)
            except ValidationError as exc:
                self.message_user(request, '; '.join(exc.messages), level=messages.ERROR)

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order','product','quantity','unit_price',]
    readonly_fields = ['order','product','quantity','unit_price']

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
