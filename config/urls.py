"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from allauth.account.views import login as signin, logout as signout
from accounts.views import legacy_signin, legacy_signout, profile
from django.contrib import admin
from django.urls import path,include
from django.conf import settings
from debug_toolbar.toolbar import debug_toolbar_urls
from django.conf.urls.static import static


urlpatterns = ([
    path('admin/', admin.site.urls),
    path('', include('pages.urls')),
    path('products/', include('products.urls')),
    path('accounts/logout/', legacy_signout),
    path('accounts/login/', legacy_signin),
    path('accounts/profile/', profile, name='account_profile'),
    path('accounts/', include('allauth.urls')),
    path('accounts/signin/', signin, name='account_login'),
    path('accounts/signout/', signout, name='account_logout'),
    path('cart/', include('cart.urls')),
    path('orders/', include("orders.urls")),
    path('payments/', include("payments.urls")),
    path("rosetta/", include("rosetta.urls")),
    path("i18n/", include("django.conf.urls.i18n")),
]+ debug_toolbar_urls())

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
