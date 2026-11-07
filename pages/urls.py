from django.urls import path
from . import views
from . import ticket_views

urlpatterns = ([
    path('', views.home, name='home'),
    path('shop/', views.storefront, name='storefront'),
    path('contactus/',views.contactus, name='contactus' ),
    path('support/', ticket_views.ticket_list, name='ticket_list'),
    path('support/<uuid:reference>/', ticket_views.ticket_detail, name='ticket_detail'),

])
