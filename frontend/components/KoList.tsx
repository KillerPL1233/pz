"use client";

import { useEffect, useState } from "react";

type KO = {
    id: number;
    name: string;
    city: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
};

const API_BASE =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function KoList() {
    const [items, setItems] = useState<KO[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch(`${API_BASE}/api/ko/`)
            .then((res) => {
                if (!res.ok)
                    throw new Error("Błąd podczas ładowania listy kuratoriów");
                return res.json();
            })
            .then(setItems)
            .catch(() =>
                setError("Nie udało się załadować listy Kuratoriów Oświaty.")
            )
            .finally(() => setLoading(false));
    }, []);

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
