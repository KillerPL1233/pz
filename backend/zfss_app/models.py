from django.db import models

class Wniosek(models.Model):
    pracownik = models.CharField(max_length=100)
    typ_swiadczenia = models.CharField(max_length=100)
    kwota = models.DecimalField(max_digits=10, decimal_places=2)
    data_decyzji = models.DateField()
    status = models.CharField(max_length=50)