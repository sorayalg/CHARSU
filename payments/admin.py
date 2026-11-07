from django.contrib import admin
from .models import PaymentAttempt


@admin.register(PaymentAttempt)
class PaymentAttemptAdmin(admin.ModelAdmin):
    list_display = ['id', 'order', 'provider', 'amount', 'currency', 'status', 'created_at']
    list_filter = ['provider', 'status', 'currency']
    search_fields = ['external_id', 'reference', 'order__id']
    readonly_fields = [field.name for field in PaymentAttempt._meta.fields]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
