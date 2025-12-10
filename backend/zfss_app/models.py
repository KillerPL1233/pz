from django.db import models

class Wniosek(models.Model):
    PRZETYPY = [
        ('dofinansowanie_wypoczynku', 'Dofinansowanie wypoczynku'),

    ]
    STATUSY = [
        ('złożony', 'Złożony'),
        ('oczekuje', 'Oczekuje na akceptację'),
        ('zaakceptowany', 'Zaakceptowany'),
        ('odrzucony', 'Odrzucony'),
    ]

    pracownik = models.CharField(max_length=100)
    typ_swiadczenia = models.CharField(max_length=100, choices=PRZETYPY)
    kwota = models.DecimalField(max_digits=10, decimal_places=2)
    data_utworzenia = models.DateField(auto_now_add=True)
    data_decyzji = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=50, choices=STATUSY, default='oczekuje')

    def __str__(self):
        return f"{self.pracownik} - {self.typ_swiadczenia} ({self.kwota})"