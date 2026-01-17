"use client";

import { useEffect, useMemo, useState} from "react";

type ODN = {
    id: number;
    name: string;
    city: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
};

const API_BASE =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

type Filters = {
  city: string;
  radiusKm: number;
  enabled: boolean;
};

export default function OdnList({ filters }: { filters: Filters }) {

    const [items, setItems] = useState<ODN[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const url = useMemo(() => {
  const base = `${API_BASE}/api/odn/`;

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
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setItems(data);
        setError(null); // czyścimy błąd po sukcesie
      })
      .catch(() => {
        if (cancelled) return;
        setError("Nie udało się załadować listy ODN.");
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
                <p className="text-sm text-slate-500">Ładowanie listy ODN…</p>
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
                Brak zdefiniowanych ośrodków doskonalenia nauczycieli.
            </div>
        );
    }

    return (
        <section className="space-y-4">
            {items.map((odn) => (
                <article
                    key={odn.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                    {/* Góra karty: „badge” + nazwa */}
                    <header className="mb-3 flex items-start justify-between gap-2">
                        <div className="flex flex-col gap-1">
                            <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                                ODN
                            </span>
                            <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                                {odn.name}
                            </h2>
                        </div>

                        {odn.city && (
                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                {odn.city}
                            </span>
                        )}
                    </header>

                    {/* Treść karty w układzie „szczegóły” jak w portalu */}
                    <dl className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Adres
                            </dt>
                            <dd className="mt-0.5">
                                {odn.city || odn.address ? (
                                    <>
                                        {odn.city && <span>{odn.city}</span>}
                                        {odn.address && (
                                            <span>
                                                {odn.city ? `, ${odn.address}` : odn.address}
                                            </span>
                                        )}
                                    </>
                                ) : (
                                    <span className="text-slate-400">Brak adresu</span>
                                )}
                            </dd>
                        </div>

                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                Kontakt
                            </dt>
                            <dd className="mt-0.5 space-x-1">
                                {odn.phone || odn.email ? (
                                    <>
                                        {odn.phone && (
                                            <span>
                                                Tel:{" "}
                                                <a
                                                    href={`tel:${odn.phone}`}
                                                    className="font-medium text-sky-700 hover:underline"
                                                >
                                                    {odn.phone}
                                                </a>
                                            </span>
                                        )}
                                        {odn.phone && odn.email && <span>|</span>}
                                        {odn.email && (
                                            <span>
                                                E-mail:{" "}
                                                <a
                                                    href={`mailto:${odn.email}`}
                                                    className="font-medium text-sky-700 hover:underline"
                                                >
                                                    {odn.email}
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
                                {odn.website ? (
                                    <a
                                        href={odn.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1 font-medium text-sky-700 hover:underline"
                                    >
                                        <span>{odn.website}</span>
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
