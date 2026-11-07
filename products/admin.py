from django.contrib import admin
from .models import Product,Category,ProductImage,ProductType,Attribute,AttributeValue,Comment
from mptt.admin import DraggableMPTTAdmin
from django.contrib import messages
from django.contrib.admin.helpers import ACTION_CHECKBOX_NAME
from django.db import transaction
from django.template.response import TemplateResponse
from django.core.exceptions import PermissionDenied
from django.http import HttpResponseRedirect

from .admin_forms import PercentageDiscountForm, ProductPricingAdminForm, current_discount_percentage
from .pricing import apply_percentage_discount

@admin.register(Category)
class CategoryAdmin(DraggableMPTTAdmin):
    list_display = ("tree_actions", "indented_title", "name")
    search_fields = ("name",)

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1

class AttributeValueInline(admin.TabularInline):
    model = AttributeValue
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    change_list_template = 'admin/products/product/change_list.html'
    form = ProductPricingAdminForm
    list_display = ('name','product_type','category','price','discount_price','discount_percentage','effective_price','stock','is_available')
    list_editable = ('price', 'discount_price', 'stock', 'is_available')
    readonly_fields = ('effective_price',)
    fields = ('name', 'slug', 'category', 'product_type', 'description', 'price',
              'discount_price', 'discount_percentage', 'effective_price', 'stock', 'is_available')
    search_fields = ('name',)
    list_filter = ('category',)
    inlines = [ProductImageInline , AttributeValueInline]
    actions = ['percentage_discount']

    @admin.display(description='Discount % / درصد تخفیف')
    def discount_percentage(self, obj):
        value = current_discount_percentage(obj)
        return f'{value}%' if value is not None else '—'

    @admin.display(description='Purchase price / قیمت خرید')
    def effective_price(self, obj):
        return obj.effective_price if obj is not None and obj.price is not None else '—'

    def get_changelist_form(self, request, **kwargs):
        kwargs.setdefault('form', ProductPricingAdminForm)
        return super().get_changelist_form(request, **kwargs)

    @transaction.atomic
    def apply_discount_and_log(self, request, queryset, percentage):
        updated, skipped = apply_percentage_discount(queryset, percentage)
        for product in updated:
            self.log_change(request, product, f'Applied a {percentage}% discount from the regular price; 0 removes discount.')
        self.message_user(request, f'{len(updated)} products updated. / تخفیف {len(updated)} محصول به‌روز شد.', messages.SUCCESS)
        if skipped:
            self.message_user(request, f'{skipped} products skipped: discount cannot be represented as a positive amount below the regular price. / تخفیف {skipped} محصول به دلیل محدودیت گردکردن مبلغ یا قیمت نامعتبر اعمال نشد.', messages.WARNING)

    def changelist_view(self, request, extra_context=None):
        applying = request.method == 'POST' and '_apply_global_discount' in request.POST
        can_change = self.has_change_permission(request)
        if applying and not can_change:
            raise PermissionDenied
        form = PercentageDiscountForm(request.POST if applying else None)
        if applying and form.is_valid():
            self.apply_discount_and_log(request, self.get_queryset(request), form.cleaned_data['percentage'])
            return HttpResponseRedirect(request.get_full_path())
        context = {**(extra_context or {}), 'global_discount_form': form,
                   'can_apply_global_discount': can_change}
        if can_change:
            context['global_discount_product_count'] = self.get_queryset(request).count()
        return super().changelist_view(request, extra_context=context)

    @admin.action(description='Apply percentage discount / اعمال تخفیف درصدی', permissions=['change'])
    @transaction.atomic
    def percentage_discount(self, request, queryset):
        form = PercentageDiscountForm(request.POST if 'apply_discount' in request.POST else None)
        if 'apply_discount' in request.POST and form.is_valid():
            percentage = form.cleaned_data['percentage']
            self.apply_discount_and_log(request, queryset, percentage)
            return None
        return TemplateResponse(request, 'admin/products/percentage_discount.html', {
            **self.admin_site.each_context(request),
            'title': 'Apply percentage discount / اعمال تخفیف درصدی',
            'opts': self.model._meta, 'form': form,
            'selected_count': queryset.count(), 'preview_products': queryset.order_by('pk')[:5],
            'selected_ids': request.POST.getlist(ACTION_CHECKBOX_NAME),
            'selection_name': ACTION_CHECKBOX_NAME,
            'select_across': request.POST.get('select_across', '0'),
        })



@admin.register(ProductType)
class ProductTypeAdmin(admin.ModelAdmin):
    list_display = ("name",)


@admin.register(Attribute)
class AttributeAdmin(admin.ModelAdmin):
    list_display = ("name", "product_type")


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("product", "author", "stars", "created_at", "active")
