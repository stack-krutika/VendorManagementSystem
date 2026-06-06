from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "Admin", "Admin"
        PROCUREMENT_OFFICER = "Procurement Officer", "Procurement Officer"
        VENDOR = "Vendor", "Vendor"
        MANAGER_APPROVER = "Manager / Approver", "Manager / Approver"

    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=30)
    role = models.CharField(max_length=30, choices=Role.choices)
    country = models.CharField(max_length=100)
    avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)

    REQUIRED_FIELDS = ["email", "first_name", "last_name", "phone", "role", "country"]

    def __str__(self):
        return self.email or self.username
