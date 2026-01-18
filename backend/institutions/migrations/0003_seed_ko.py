from django.db import migrations

def create_ko(apps, schema_editor):
    Institution = apps.get_model("institutions", "Institution")

    data = [
        {
            "name": "Dolnośląskie Kuratorium Oświaty",
            "city": "Dolnośląskie / Wrocław",
            "address": "Plac Powstańców Warszawy 1, 50-153 Wrocław",
            "phone": "+48 71 340 63 36",
            "email": "poczta@kuratorium.wroclaw.pl",
            "website": "https://www.kuratorium.wroclaw.pl/",
        },
        {
            "name": "Kujawsko-Pomorskie Kuratorium Oświaty",
            "city": "Kujawsko-Pomorskie / Bydgoszcz",
            "address": "ul. S. Konarskiego 1-3, 85-066 Bydgoszcz",
            "phone": "+48 52 34 97 605",
            "email": "kurator@bydgoszcz.uw.gov.pl",
            "website": "https://www.gov.pl/web/ko-bydgoszcz",
        },
        {
            "name": "Lubelskie Kuratorium Oświaty",
            "city": "Lubelskie / Lublin",
            "address": "ul. 3 Maja 6, 20-950 Lublin",
            "phone": "+48 81 538 52 00",
            "email": "kurator@kuratorium.lublin.pl",
            "website": "https://www.kuratorium.lublin.pl/",
        },
        {
            "name": "Lubuskie Kuratorium Oświaty",
            "city": "Lubuskie / Gorzów Wielkopolski",
            "address": "ul. Jagiellończyka 10, 66-400 Gorzów Wlkp.",
            "phone": "+48 95 720 84 12",
            "email": "kuratorium@ko-gorzow.edu.pl",
            "website": "",
        },
        {
            "name": "Łódzkie Kuratorium Oświaty",
            "city": "Łódzkie / Łódź",
            "address": "Al. Kościuszki 120a, 90-446 Łódź",
            "phone": "+48 42 637 70 55",
            "email": "kolodz@kuratorium.lodz.pl",
            "website": "",
        },
        {
            "name": "Małopolskie Kuratorium Oświaty",
            "city": "Małopolskie / Kraków",
            "address": "ul. Szlak 73, 31-153 Kraków",
            "phone": "+48 12 448 11 10",
            "email": "kurator@kuratorium.krakow.pl",
            "website": "https://www.kuratorium.krakow.pl/",
        },
        {
            "name": "Mazowieckie Kuratorium Oświaty",
            "city": "Mazowieckie / Warszawa",
            "address": "Al. Jerozolimskie 32, 00-024 Warszawa",
            "phone": "+48 22 551 24 00",
            "email": "kuratorium@kuratorium.waw.pl",
            "website": "https://www.kuratorium.waw.pl/",
        },
        {
            "name": "Opolskie Kuratorium Oświaty",
            "city": "Opolskie / Opole",
            "address": "ul. Piastowska 14, 45-082 Opole",
            "phone": "+48 77 452 45 68",
            "email": "kontakt@kuratorium.opole.pl",
            "website": "",
        },
        {
            "name": "Podkarpackie Kuratorium Oświaty",
            "city": "Podkarpackie / Rzeszów",
            "address": "ul. Grunwaldzka 15, 35-959 Rzeszów",
            "phone": "+48 17 867 11 42",
            "email": "kuratorium@ko.rzeszow.pl",
            "website": "",
        },
        {
            "name": "Podlaskie Kuratorium Oświaty",
            "city": "Podlaskie / Białystok",
            "address": "Rynek Kościuszki 9, 15-950 Białystok",
            "phone": "+48 85 748 48 48",
            "email": "kuratorium@kuratorium.bialystok.pl",
            "website": "",
        },
        {
            "name": "Pomorskie Kuratorium Oświaty",
            "city": "Pomorskie / Gdańsk",
            "address": "ul. Wały Jagiellońskie 24, 80-853 Gdańsk",
            "phone": "+48 58 322 29 00",
            "email": "kuratorium@kuratorium.gda.pl",
            "website": "",
        },
        {
            "name": "Śląskie Kuratorium Oświaty",
            "city": "Śląskie / Katowice",
            "address": "ul. Powstańców 41a, 40-024 Katowice",
            "phone": "+48 32 606 30 35",
            "email": "kancelaria@kuratorium.katowice.pl",
            "website": "",
        },
        {
            "name": "Świętokrzyskie Kuratorium Oświaty",
            "city": "Świętokrzyskie / Kielce",
            "address": "Al. IX Wieków Kielc 3, 25-516 Kielce",
            "phone": "+48 41 342 16 34",
            "email": "kurator@kuratorium.kielce.pl",
            "website": "",
        },
        {
            "name": "Warmińsko-Mazurskie Kuratorium Oświaty",
            "city": "Warmińsko-Mazurskie / Olsztyn",
            "address": "Al. Piłsudskiego 7/9, 10-959 Olsztyn",
            "phone": "+48 89 523 26 00",
            "email": "ko@ko.olsztyn.pl",
            "website": "",
        },
        {
            "name": "Wielkopolskie Kuratorium Oświaty",
            "city": "Wielkopolskie / Poznań",
            "address": "ul. Kościuszki 93, 60-967 Poznań",
            "phone": "+48 61 670 40 81",
            "email": "kancelaria@ko.poznan.pl",
            "website": "",
        },
        {
            "name": "Zachodniopomorskie Kuratorium Oświaty",
            "city": "Zachodniopomorskie / Szczecin",
            "address": "ul. Wały Chrobrego 4, 70-502 Szczecin",
            "phone": "+48 91 442 75 00",
            "email": "kuratorium@kuratorium.szczecin.pl",
            "website": "",
        },
    ]


    for item in data:
        Institution.objects.create(
            **item,
            type="KO",
        )

def delete_ko(apps, schema_editor):
    Institution = apps.get_model("institutions", "Institution")
    Institution.objects.filter(type="KO").delete()

class Migration(migrations.Migration):

    dependencies = [
        ("institutions", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(create_ko, delete_ko),
    ]
