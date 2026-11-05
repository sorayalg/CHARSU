from django. contrib.auth.models import AbstractUser

from django.db import models
from uuid import uuid4


def avatar_upload_path(instance, filename):
    return f'avatars/{instance.pk}/{uuid4().hex}.jpg'

class CustomUser(AbstractUser):
    age = models.PositiveIntegerField(null=True , blank=True)
    phone = models.CharField(max_length=20, blank=True)
    country = models.CharField(max_length=100, blank=True)
    city = models.CharField(max_length=100, blank=True)
    address = models.CharField(max_length=500, blank=True)
    postal_code = models.CharField(max_length=20, blank=True)
    avatar = models.ImageField(upload_to=avatar_upload_path, blank=True)
