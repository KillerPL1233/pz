// frontend/app/settings/notifications/page.tsx
// @ts-nocheck  // wyłączamy sprawdzanie typów w tym pliku

"use client";

import { useEffect, useState } from "react";
import {
  getNotificationCategories,
  getUserNotificationPreferences,
  updateUserNotificationPreferences,
} from "@/lib/apiNotifications";

export default function NotificationSettingsPage() {
  const [items, setItems] = useState([]); // [{id, key, name, enabled}]
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [categories, prefs] = await Promise.all([
          getNotificationCategories(),
          getUserNotificationPreferences(),
        ]);

        if (!Array.isArray(categories) || !Array.isArray(prefs)) {
          console.error("Nieoczekiwane dane z API:", { categories, prefs });
          setError("Błąd danych z API.");
          setItems([]);
          return;
        }

        const mapped = categories.map((cat: any) => {
          const pref = prefs.find((p: any) => p.category === cat.id);

          return {
            ...cat,
            enabled: pref ? pref.enabled : true, // domyślnie włączone
          };
        });

        setItems(mapped);
      } catch (e: any) {
        console.error(e);
        setError(e.message || "Nie udało się pobrać danych.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleToggle = (categoryId: number) => {
    setItems((prev: any[]) =>
      prev.map((item: any) =>
        item.id === categoryId ? { ...item, enabled: !item.enabled } : item
      )
    );
    setSuccess(null);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const payload = items.map((item: any) => ({
        category_id: item.id,
        enabled: item.enabled,
      }));

      await updateUserNotificationPreferences(payload);

      setSuccess("Ustawienia zostały zapisane.");
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Nie udało się zapisać ustawień.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
        Ustawienia powiadomień
      </h1>

      <p style={{ marginBottom: "1.5rem", color: "#555" }}>
        Wybierz, z jakich kategorii chcesz otrzymywać powiadomienia.
      </p>

      {loading && <p>Ładowanie danych...</p>}

      {error && (
        <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>
      )}

      {success && (
        <p style={{ color: "green", marginBottom: "1rem" }}>{success}</p>
      )}

      {!loading && items.length === 0 && !error && (
        <p>Brak dostępnych kategorii.</p>
      )}

      {!loading && items.length > 0 && (
        <div
          style={{
            display: "grid",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          {items.map((item: any) => (
            <label
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.75rem 1rem",
                border: "1px solid #ddd",
                borderRadius: "0.5rem",
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "#777",
                  }}
                >
                  Klucz: {item.key}
                </div>
              </div>

              <input
                type="checkbox"
                checked={item.enabled}
                onChange={() => handleToggle(item.id)}
              />
            </label>
          ))}
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={saving || loading || items.length === 0}
        style={{
          padding: "0.6rem 1.2rem",
          borderRadius: "0.5rem",
          border: "none",
          cursor: saving || loading ? "not-allowed" : "pointer",
          opacity: saving || loading ? 0.7 : 1,
        }}
      >
        {saving ? "Zapisywanie..." : "Zapisz ustawienia"}
      </button>
    </main>
  );
}
