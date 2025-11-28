from django.db import migrations

def create_odn(apps, schema_editor):
    Institution = apps.get_model("institutions", "Institution")

    data = [
        ("Zachodniopomorskie Centrum Doskonalenia Nauczycieli", "Szczecin"),
        ("Centrum Doskonalenia Nauczycieli", "Piła"),
        ("Centrum Edukacji Nauczycieli", "Białystok"),
        ("Centrum Edukacji Nauczycieli", "Gdańsk"),
        ("Centrum Edukacji Nauczycieli", "Koszalin"),
        ("Centrum Edukacji Nauczycieli", "Suwałki"),
        ("Dolnośląskie Centrum Doskonalenia Nauczycieli i Informacji Pedagogicznej", "Wrocław"),
        ("Kujawsko-Pomorskie Centrum Edukacji Nauczycieli", "Bydgoszcz"),
        ("Kujawsko-Pomorskie Centrum Edukacji Nauczycieli", "Toruń"),
        ("Kujawsko-Pomorskie Centrum Edukacji Nauczycieli", "Włocławek"),
        ("Małopolskie Centrum Doskonalenia Nauczycieli", "Kraków"),
        ("Mazowieckie Samorządowe Centrum Doskonalenia Nauczycieli", ""),
        ("MCDN Ośrodek Doskonalenia Nauczycieli", "Kraków"),
        ("MCDN Ośrodek Doskonalenia Nauczycieli", "Nowy Sącz"),
        ("MCDN Ośrodek Doskonalenia Nauczycieli", "Oświęcim"),
        ("MCDN Ośrodek Doskonalenia Nauczycieli", "Tarnów"),
        ("Ośrodek Doskonalenia Nauczycieli", "Kalisz"),
        ("Ośrodek Doskonalenia Nauczycieli", "Łomża"),
        ("Ośrodek Doskonalenia Nauczycieli", "Ostrołęka"),
        ("Ośrodek Doskonalenia Nauczycieli", "Poznań"),
        ("Ośrodek Doskonalenia Nauczycieli", "Słupsk"),
        ("Ośrodek Doskonalenia Nauczycieli", "Zamość"),
        ("Ośrodek Doskonalenia Nauczycieli", "Zielona Góra"),
        ("Ośrodek Kształcenia Ustawicznego Nauczycieli", "Leszno"),
        ("Ośrodek Edukacji Informatycznej i Zastosowań Komputerowych", "Warszawa"),
        ("Podkarpackie Centrum Edukacji Nauczycieli", "Rzeszów"),
        ("Świętokrzyskie Centrum Doskonalenia Nauczycieli", "Kielce"),
        ("Tarnowski Ośrodek Doradztwa Metodycznego", "Tarnów"),
        ("Warmińsko-Mazurski Ośrodek Doskonalenia Nauczycieli", "Elbląg"),
        ("Warmińsko-Mazurski Ośrodek Doskonalenia Nauczycieli", "Olsztyn"),
        ("Wojewódzki Ośrodek Doskonalenia Informatycznego i Politechnicznego", "Opole"),
        ("Wojewódzki Ośrodek Doskonalenia Nauczycieli", "Biała Podlaska"),
        ("Wojewódzki Ośrodek Doskonalenia Nauczycieli", "Lublin"),
        ("Wojewódzki Ośrodek Doskonalenia Nauczycieli", "Łódź"),
        ("Wojewódzki Ośrodek Doskonalenia Nauczycieli", "Sieradz"),
        ("Regionalny Ośrodek Doskonalenia Nauczycieli \"WOM\"", "Bielsko-Biała"),
        ("Wojewódzki Ośrodek Metodyczny", "Częstochowa"),
        ("Wojewódzki Ośrodek Metodyczny", "Gorzów Wielkopolski"),
        ("Wojewódzki Ośrodek Metodyczny", "Katowice"),
        ("Wojewódzki Ośrodek Metodyczny", "Opole"),
        ("Regionalny Ośrodek Metodyczno-Edukacyjny METIS", ""),
        ("Wojewódzkie Centrum Doskonalenia Nauczycieli i Kształcenia Praktycznego", "Łódź"),
        ("Ośrodek Doskonalenia Nauczycieli w Szczecinie", "Szczecin"),
        ("Regionalny Ośrodek Doskonalenia Nauczycieli i Informacji Pedagogicznej \"WOM\"", "Rybnik"),
        ("Miejski Ośrodek Edukacji Nauczycieli", "Bydgoszcz"),
    ]

    for name, city in data:
        Institution.objects.create(
            name=name,
            city=city,
            type="ODN",
        )

def delete_odn(apps, schema_editor):
    Institution = apps.get_model("institutions", "Institution")
    Institution.objects.filter(type="ODN").delete()

class Migration(migrations.Migration):

    dependencies = [
        ("institutions", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(create_odn, delete_odn),
    ]
