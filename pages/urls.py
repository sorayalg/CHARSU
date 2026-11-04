from django.urls import path
from . import views

urlpatterns = ([
    path('', views.home, name='home'),
    path('shop/', views.storefront, name='storefront'),
    path('contactus/',views.contactus, name='contactus' ),

])
