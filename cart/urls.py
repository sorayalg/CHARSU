from django.urls import path
from . import views

urlpatterns = [
    path('add/<slug:slug>/', views.add_to_cart, name="add_to_cart"),
    path('', views.cart_detail, name='cart_detail'),
    path('remove/<slug:slug>/', views. remove_from_cart, name='remove_cart')]