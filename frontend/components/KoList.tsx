"use client";

import { useEffect, useMemo, useState } from "react";

type KO = {
    id: number;
    name: string;
    city: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
};
type Filters = {
  city: string;
  radiusKm: number;
  enabled: boolean;
};
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000"; 

export default function KoList({ filters }: { filters: Filters }) {
// >>> ZMIANA: komponent przyjmuje props `filters`, a nie pusty `KoList()`

  const [items, setItems] = useState<KO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const url = useMemo(() => {
    const base = `${API_BASE}/api/ko/`;

    if (!filters.enabled) return base;

    const params = new URLSearchParams();
    params.set("city", filters.city);
    params.set("radius_km", String(filters.radiusKm));

    return `${base}?${params.toString()}`;
  }, [filters.enabled, filters.city, filters.radiusKm]);
   useEffect(() => {
    let cancelled = false;

    fetch(url)
      .then(async (res) => {
        if (!res.ok) {
          // >>> ZMIANA: próbujemy wyciągnąć komunikat walidacji z DRF
          const text = await res.text();
          throw new Error(text || `HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setItems(data);
        setError(null);
      })
      .catch((e) => {
        if (cancelled) return;

        // >>> ZMIANA: jeśli backend zwróci JSON z błędem (np. {"city":["..."]})
        try {
          const parsed = JSON.parse(e.message);
          const msg =
            parsed?.city?.[0] ||
            parsed?.radius_km?.[0] ||
            parsed?.detail ||
            "Nie udało się załadować listy Kuratoriów Oświaty.";
          setError(msg);
        } catch {
          setError("Nie udało się załadować listy Kuratoriów Oświaty.");
        }
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

    if (loading) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">
                    Ładowanie listy kuratoriów…
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
            </div>
        );
    }

    if (!items.length) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
                Brak zdefiniowanych Kuratoriów Oświaty.
            </div>
        );
    }

    return (
        <section className="space-y-4">
            {items.map((ko) => (
                <article
                    key={ko.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                    <header className="mb-3 flex items-start justify-between gap-2">
                        <div className="flex flex-col gap-1">
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                KO
                            </span>
                            <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                                {ko.name}
                            </h2>
                        </div>

                        {ko.city && (
                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                {ko.city}
                            </span>
                        )}
                    </header>

                    <dl className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Adres
                            </dt>
                            <dd className="mt-0.5">
                                {ko.address ? (
                                    ko.address
                                ) : (
                                    <span className="text-slate-400">
                                        Brak adresu
                                    </span>
                                )}
                            </dd>
                        </div>

                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Kontakt
                            </dt>
                            <dd className="mt-0.5 space-x-1">
                                {ko.phone || ko.email ? (
                                    <>
                                        {ko.phone && (
                                            <span>
                                                Tel:{" "}
                                                <a
                                                    href={`tel:${ko.phone}`}
                                                    className="font-medium text-emerald-700 hover:underline"
                                                >
                                                    {ko.phone}
                                                </a>
                                            </span>
                                        )}
                                        {ko.phone && ko.email && <span>|</span>}
                                        {ko.email && (
                                            <span>
                                                E-mail:{" "}
                                                <a
                                                    href={`mailto:${ko.email}`}
                                                    className="font-medium text-emerald-700 hover:underline"
                                                >
                                                    {ko.email}
                                                </a>
                                            </span>
                                        )}
                                    </>
                                ) : (
                                    <span className="text-slate-400">
                                        Brak danych kontaktowych
                                    </span>
                                )}
                            </dd>
                        </div>

                        <div className="sm:col-span-2">
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Strona internetowa
                            </dt>
                            <dd className="mt-0.5">
                                {ko.website ? (
                                    <a
                                        href={ko.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline"
                                    >
                                        <span>{ko.website}</span>
                                        <span aria-hidden>↗</span>
                                    </a>
                                ) : (
                                    <span className="text-slate-400">
                                        Brak strony internetowej
                                    </span>
                                )}
                            </dd>
                        </div>
                    </dl>
                </article>
            ))}
        </section>
    );
}
