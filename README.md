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
