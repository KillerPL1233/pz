// frontend/lib/apiNotifications.ts
// @ts-nocheck  // wyłączamy sprawdzanie typów w tym pliku

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

async function handleResponse(res: Response) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(
      `Błąd API (${res.status}): ${res.statusText}. Odpowiedź: ${text}`
    );
  }
  return res.json();
}

// GET /api/notifications/categories/
export async function getNotificationCategories() {
  const res = await fetch(`${API_URL}/api/notifications/categories/`, {
    method: "GET",
  });
  return handleResponse(res); // będzie tablica kategorii
}

// GET /api/notifications/preferences/
export async function getUserNotificationPreferences() {
  const res = await fetch(`${API_URL}/api/notifications/preferences/`, {
    method: "GET",
  });
  return handleResponse(res); // będzie tablica preferencji
}

// PUT /api/notifications/preferences/
export async function updateUserNotificationPreferences(payload: any[]) {
  const res = await fetch(`${API_URL}/api/notifications/preferences/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(res); // zwróci aktualne preferencje (możesz olać wynik)
}
