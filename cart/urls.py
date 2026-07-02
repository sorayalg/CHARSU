from django.urls import path
from . import views
app_name = 'cart'
urlpatterns = [
    path('add/<slug:slug>/', views.add_to_cart, name="add_to_cart"),
    path('', views.cart_detail, name='cart_detail'),
    path('remove/<slug:slug>/', views. remove_from_cart, name='remove_cart'),
    path("increase/<slug:slug>/", views.increase_quantity, name="increase_quantity"),
    path("decrease/<slug:slug>/", views.decrease_quantity, name="decrease_quantity"),
]