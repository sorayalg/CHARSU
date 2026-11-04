from django.urls import path

from django.views.generic import RedirectView

from .views import ProductDetailView

urlpatterns = [
    path('', RedirectView.as_view(pattern_name='storefront', query_string=True)),
    path('product/<slug:slug>/', ProductDetailView.as_view(), name='product_detail')
]