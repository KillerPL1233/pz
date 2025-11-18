# 🚀 Szybki start — Django + Next.js (Dev)

Poniższa instrukcja pokazuje jak krok po kroku uruchomić projekt w środowisku deweloperskim.

---

## 🐍 Backend — Django

### 1️⃣ Stwórz środowisko wirtualne (VENV)
```bash
---- # Linux
python3 -m venv venv            # Linux
source venv/bin/activate       # Linux / macOS

---- # Windows
python -m venv venv
venv\Scripts\activate      # Windows PowerShell

```

### 2️⃣ Pobierz potrzebne paczki
```bash
cd backend/
pip install -r requirements.txt
```

### 3️⃣ Wykonaj migracje
```bash
python3 manage.py makemigrations
python3 manage.py migrate
```

### 3.1️⃣ Uruchom backend
```bash
python3 manage.py runserver
```

Backend będzie dostępny pod adresem:  
👉 [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

## ⚛️ Frontend — Next.js

### 4️⃣ Pobierz paczki Frontendu
```bash
cd ../frontend/
npm install
```

### 4.1️⃣ Uruchom Frontend
```bash
npm run dev
```

Frontend będzie dostępny pod adresem:  
👉 [http://localhost:3000](http://localhost:3000)

---

## ✅ Podsumowanie

| Komponent | Komenda | Adres |
|------------|----------|--------|
| Backend (Django) | `python3 manage.py runserver` | [http://127.0.0.1:8000](http://127.0.0.1:8000) |
| Frontend (Next.js) | `npm run dev` | [http://localhost:3000](http://localhost:3000) |

---

💡 **Uwaga:** Upewnij się, że masz aktywne środowisko `venv` przed uruchomieniem backendu.

ZFŚS – Rejestr Wniosków
Widok wniosków w tabeli - możliwy eksport danych do csv
Dodawanie wniosków na ten moment możliwy z:

🔗 Lista wniosków (API)
http://127.0.0.1:8000/api/wnioski/

Frontend

🔗 Strona główna aplikacji (lista wniosków)
http://localhost:3000/zfss

Backend – API


🔗 Szczegóły wniosku (API)
http://127.0.0.1:8000/api/wnioski/1/

(zmień 1 na dowolne ID)

🔗 Eksport do CSV
http://127.0.0.1:8000/api/export/

🔗 Panel administracyjny Django
http://127.0.0.1:8000/admin/
