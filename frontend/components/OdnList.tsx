"use client";

import { useEffect, useState } from "react";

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
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function OdnList() {
    const [items, setItems] = useState<ODN[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch(`${API_BASE}/api/odn/`)
            .then((res) => {
                if (!res.ok) throw new Error("Błąd podczas ładowania listy ODN");
                return res.json();
            })
            .then(setItems)
            .catch(() => setError("Nie udało się załadować listy ODN."))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Ładowanie listy ODN...</p>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (!items.length)
        return <p>Brak zdefiniowanych ośrodków doskonalenia nauczycieli.</p>;

    return (
        <div className="space-y-3">
            {items.map((odn) => (
                <article
                    key={odn.id}
                    className="border rounded-lg p-3 shadow-sm flex flex-col gap-1"
                >
                    {/* Nazwa */}
                    <h2 className="font-semibold text-base">{odn.name}</h2>

                    {/* Miasto + adres */}
                    <div className="text-sm text-gray-700">
                        {odn.city || odn.address ? (
                            <>
                                {odn.city && <span>{odn.city}</span>}
                                {odn.address && (
                                    <span>{odn.city ? `, ${odn.address}` : odn.address}</span>
                                )}
                            </>
                        ) : (
                            <span>Brak adresu</span>
                        )}
                    </div>

                    {/* Telefon / e-mail */}
                    <div className="text-sm text-gray-700">
                        {odn.phone || odn.email ? (
                            <>
                                {odn.phone && (
                                    <>
                                        Tel:{" "}
                                        <a href={`tel:${odn.phone}`} className="underline">
                                            {odn.phone}
                                        </a>
                                    </>
                                )}
                                {odn.phone && odn.email && " | "}
                                {odn.email && (
                                    <>
                                        E-mail:{" "}
                                        <a href={`mailto:${odn.email}`} className="underline">
                                            {odn.email}
                                        </a>
                                    </>
                                )}
                            </>
                        ) : (
                            <span>Brak danych kontaktowych</span>
                        )}
                    </div>

                    {/* Strona www */}
                    <div className="text-sm text-gray-700">
                        {odn.website ? (
                            <>
                                Strona:{" "}
                                <a
                                    href={odn.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="underline"
                                >
                                    {odn.website}
                                </a>
                            </>
                        ) : (
                            <span>Brak strony internetowej</span>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );

}
