from django.urls import path
from . import views
app_name = 'payments'
urlpatterns = [
    path(
        "request/<int:order_id>/",
        views.payment_request,
        name="payment_request"
    ),
    path(
        "callback/",
        views.payment_callback,
        name="payment_callback"
    ),
    path('success/<int:pk>', views.payment_success, name='payment_success'),

]