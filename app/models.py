from django.db import models


# Create your models here.

from django.db import models

class Booking(models.Model):
    # Customer Info
    fullname = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.BigIntegerField()
    adhar = models.BigIntegerField()
    # Car Info
    carname = models.CharField(max_length=100)
    image = models.URLField()
    # Pickup & Return
    pickupdate = models.DateField()
    pickuptime = models.TimeField()
    returndate = models.DateField()
    returntime = models.TimeField()
    pickuplocation = models.CharField(max_length=100)
    returnlocation = models.CharField(max_length=100)
    # Payment & Pricing
    payment = models.CharField(max_length=50)
    price = models.IntegerField()   # price per day
    days = models.IntegerField()
    total = models.IntegerField()

    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.fullname} - {self.carname}"