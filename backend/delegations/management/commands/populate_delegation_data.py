from django.core.management.base import BaseCommand
from delegations.models import DelegationType, TransportRate
from decimal import Decimal

class Command(BaseCommand):
    help = 'Populate initial delegation types and transport rates'

    def handle(self, *args, **options):
        DelegationType.objects.all().delete()
        TransportRate.objects.all().delete()

        delegation_types = [
            DelegationType(
                name='Krajowa',
                daily_allowance=Decimal('50.00'),
                accommodation_allowance=Decimal('20.00'),
                active=True
            ),
            DelegationType(
                name='Zagraniczna - UE',
                daily_allowance=Decimal('80.00'),
                accommodation_allowance=Decimal('50.00'),
                active=True
            ),
            DelegationType(
                name='Zagraniczna - spoza UE',
                daily_allowance=Decimal('100.00'),
                accommodation_allowance=Decimal('70.00'),
                active=True
            ),
        ]

        for dt in delegation_types:
            dt.save()
            self.stdout.write(self.style.SUCCESS(f'Created: {dt.name}'))

        transport_rates = [
            TransportRate(
                name='Samochód osobowy',
                rate_per_km=Decimal('0.75'),
                active=True
            ),
            TransportRate(
                name='Transport publiczny',
                rate_per_km=Decimal('0.50'),
                active=True
            ),
            TransportRate(
                name='Motocykl',
                rate_per_km=Decimal('1.00'),
                active=True
            ),
        ]

        for tr in transport_rates:
            tr.save()
            self.stdout.write(self.style.SUCCESS(f'Created: {tr.name}'))

        self.stdout.write(self.style.SUCCESS('All data populated successfully'))
