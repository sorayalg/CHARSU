from django.contrib.auth.models import User
from django.db import models
from django.urls import reverse
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from django.core.exceptions import ValidationError
from django.db.models import Case, F, When
from decimal import Decimal


from mptt.models import MPTTModel, TreeForeignKey

class Category(MPTTModel):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, max_length=100,null=True,blank=True)

    parent = TreeForeignKey(
        "self",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="children"
    )

    class MPTTMeta:
        order_insertion_by = ["name"]

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name

class ProductQuerySet(models.QuerySet):
    def with_prices(self):
        return self.annotate(catalog_price=Case(
            When(discount_price__gt=0, discount_price__lt=F('price'), then=F('discount_price')),
            default=F('price'), output_field=models.DecimalField(max_digits=10, decimal_places=2),
        ))


class Product(models.Model):
    objects = ProductQuerySet.as_manager()
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')

    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, max_length=100,null=True,blank=True)
    description = models.TextField()

    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    stock = models.PositiveIntegerField(default=0, null=True, blank=True)
    is_available = models.BooleanField(default=True ,null=True,blank=True)

    product_type = models.ForeignKey('ProductType', on_delete=models.PROTECT,null=True,blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return reverse ('product_detail', kwargs={'slug': self.slug})

    @property
    def has_discount(self):
        return self.discount_price is not None and Decimal('0') < Decimal(str(self.discount_price)) < Decimal(str(self.price))

    @property
    def effective_price(self):
        return Decimal(str(self.discount_price if self.has_discount else self.price))

    def clean(self):
        super().clean()
        errors = {}
        values = {}
        for name in ('price', 'discount_price'):
            try:
                values[name] = self._meta.get_field(name).to_python(getattr(self, name))
            except ValidationError as exc:
                errors[name] = exc.messages
                values[name] = None
        price, discount_price = values['price'], values['discount_price']
        if price is not None and price <= 0:
            errors['price'] = 'Price must be greater than zero. / قیمت باید بیشتر از صفر باشد.'
        if discount_price is not None and price is not None and not 0 < discount_price < price:
            errors['discount_price'] = 'Discount price must be greater than zero and lower than the regular price. / قیمت تخفیف باید بیشتر از صفر و کمتر از قیمت اصلی باشد.'
        if errors:
            raise ValidationError(errors)

    @property
    def can_purchase(self):
        return bool(self.is_available and self.stock and self.stock > 0)

    @property
    def cart_limit(self):
        return min(self.stock or 0, 20)

    def save(self, *args, **kwargs):
        if not self.slug:
            slug = slugify(self.name)
            unique_slug = slug
            counter = 1

            while Product.objects.filter(slug=unique_slug).exists():
                unique_slug = f"{slug}-{counter}"
                counter += 1

            self.slug = unique_slug

        super().save(*args, **kwargs)




class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='productsImages/')


class ProductType(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Attribute(models.Model):
    product_type = models.ForeignKey(ProductType, on_delete=models.CASCADE)
    name = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.product_type} - {self.name}"

class AttributeValue(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    attribute = models.ForeignKey(Attribute, on_delete=models.CASCADE)
    value = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.attribute.name}: {self.value}"

class Comment(models.Model):
    PRODUCT_STARTS =[
        ('1','VERY BAD'),
        ('2','BAD'),
        ('3','NORMAL'),
        ('4','GOOD'),
        ('5','VERY GOOD'),
    ]
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(get_user_model(), on_delete=models.CASCADE, related_name='comments')
    text = models.TextField()
    stars=models.CharField(max_length=10 , choices= PRODUCT_STARTS)
    created_at = models.DateTimeField(auto_now_add=True)
    modified_at = models.DateTimeField(auto_now=True)
    active = models.BooleanField(default=True)


