"""Isolated, credential-free tests: python manage.py test --settings=config.test_settings."""
import os

os.environ['DEBUG'] = 'False'
os.environ.setdefault('SECRET_KEY', 'test-only-not-for-deployment')
os.environ.setdefault('ALLOWED_HOSTS', 'localhost,127.0.0.1,testserver')
os.environ.setdefault('ZARINPAL_MERCHANT_ID', 'test-merchant')

from .settings import *  # noqa: E402,F403

if os.environ.get('TEST_POSTGRES') != '1':
    DATABASES = {'default': {'ENGINE': 'django.db.backends.sqlite3', 'NAME': ':memory:'}}
PASSWORD_HASHERS = ['django.contrib.auth.hashers.MD5PasswordHasher']
EMAIL_BACKEND = 'django.core.mail.backends.locmem.EmailBackend'
ZARINPAL_MERCHANT_ID = 'test-merchant'
ZARINPAL_SANDBOX = True
ZARINPAL_TEST_MERCHANT_ID = 'test-merchant'
ZARINPAL_LIVE_MERCHANT_ID = ''
ZARINPAL_LIVE_ENABLED = False
SHIPPING_FEE_TOMAN = 0
