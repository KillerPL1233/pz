from django.db import migrations

def seed_categories(apps, schema_editor):
    Category = apps.get_model('notifications', 'NotificationCategory')
    data = [
        ('prawo', 'Prawo'),
        ('finanse', 'Finanse'),
        ('awans', 'Awans'),
        ('organizacja-pracy', 'Organizacja pracy'),
    ]
    for key, name in data:
        Category.objects.get_or_create(key=key, defaults={'name': name})

class Migration(migrations.Migration):
    dependencies = [
        ('notifications', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(seed_categories, migrations.RunPython.noop),
    ]
