from django.core.management.base import BaseCommand
from message_categories.models import TeacherMessageCategory

DEFAULT_CATEGORIES = [
    ("prawo", "Prawo oświatowe"),
    ("finanse", "Finanse i świadczenia"),
    ("awans", "Awans zawodowy"),
    ("organizacja_pracy", "Organizacja pracy"),
    ("zdrowie", "Zdrowie i dobrostan"),
    ("narzedzia", "Narzędzia i kalkulatory"),
]

class Command(BaseCommand):
    help = "Seed default teacher message categories"

    def handle(self, *args, **options):
        for key, name in DEFAULT_CATEGORIES:
            TeacherMessageCategory.objects.get_or_create(
                key=key,
                defaults={"name": name},
            )
        self.stdout.write(self.style.SUCCESS("Categories seeded successfully"))
