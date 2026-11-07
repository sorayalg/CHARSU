from django.contrib import admin
from .models import Product,Category,ProductImage,ProductType,Attribute,AttributeValue,Comment
from mptt.admin import DraggableMPTTAdmin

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
    list_display = ('name','product_type','category','price','discount_price','effective_price','stock','is_available')
    list_editable = ('stock', 'is_available')
    search_fields = ('name',)
    list_filter = ('category',)
    inlines = [ProductImageInline , AttributeValueInline]



@admin.register(ProductType)
class ProductTypeAdmin(admin.ModelAdmin):
    list_display = ("name",)


@admin.register(Attribute)
class AttributeAdmin(admin.ModelAdmin):
    list_display = ("name", "product_type")


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("product", "author", "stars", "created_at", "active")
