"use client";

import { useEffect, useState } from "react";

type PinnedNotice = {
    id: number;
    title: string;
    excerpt: string;
    source_url: string;
    pdf_url: string | null;
    pinned_at: string | null;
};

const API_BASE_URL = "http://127.0.0.1:8000/api";

export default function BoardPage() {
    const [notices, setNotices] = useState<PinnedNotice[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                const res = await fetch(`${API_BASE_URL}/notifications-board/pinned/`);
                if (!res.ok) throw new Error("Błąd pobierania danych");
                const data = await res.json();
                setNotices(data.items || []);
            } catch (e: any) {
                setError(e.message || "Nie udało się pobrać komunikatów");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    function formatDate(iso: string | null) {
        if (!iso) return "";
        const d = new Date(iso);
        return d.toLocaleString("pl-PL");
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "2rem 1rem",
                background: "#0f172a", // ciemne tło strony (granat)
                display: "flex",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "960px",
                    background: "#f9fafb", // jasne tło „tablicy”
                    borderRadius: "16px",
                    boxShadow: "0 20px 40px rgba(15,23,42,0.4)",
                    padding: "2rem",
                    boxSizing: "border-box",
                }}
            >
                <header
                    style={{
                        marginBottom: "1.5rem",
                        borderBottom: "1px solid #e5e7eb",
                        paddingBottom: "1rem",
                    }}
                >
                    <h1
                        style={{
                            margin: 0,
                            fontSize: "1.8rem",
                            fontWeight: 700,
                            color: "#111827",
                        }}
                    >
                        Tablica pokoju nauczycielskiego
                    </h1>
                    <p
                        style={{
                            marginTop: "0.5rem",
                            color: "#4b5563",
                            fontSize: "0.95rem",
                        }}
                    >
                        Przypięte komunikaty dyrektora dostępne dla nauczycieli.
                    </p>
                </header>

                {loading && <p style={{ color: "#4b5563" }}>Ładowanie...</p>}
                {error && <p style={{ color: "#b91c1c" }}>Błąd: {error}</p>}
                {!loading && notices.length === 0 && (
                    <p style={{ color: "#6b7280" }}>Brak przypiętych komunikatów.</p>
                )}

                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                    {notices.map((n) => (
                        <li
                            key={n.id}
                            style={{
                                background: "#ffffff",
                                borderRadius: "12px",
                                border: "1px solid #e5e7eb",
                                padding: "1.25rem 1.5rem",
                                marginBottom: "1rem",
                                boxShadow: "0 8px 18px rgba(15,23,42,0.08)",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    gap: "1rem",
                                    alignItems: "flex-start",
                                    marginBottom: "0.5rem",
                                }}
                            >
                                <h2
                                    style={{
                                        margin: 0,
                                        fontSize: "1.2rem",
                                        fontWeight: 600,
                                        color: "#111827",
                                    }}
                                >
                                    {n.title}
                                </h2>

                                {n.pinned_at && (
                                    <span
                                        style={{
                                            fontSize: "0.8rem",
                                            color: "#6b7280",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                    Przypięto: {formatDate(n.pinned_at)}
                  </span>
                                )}
                            </div>

                            <p
                                style={{
                                    margin: "0.25rem 0 0.75rem",
                                    color: "#374151",
                                    fontSize: "0.95rem",
                                    whiteSpace: "pre-wrap",
                                }}
                            >
                                {n.excerpt}
                            </p>

                            <p
                                style={{
                                    margin: "0 0 0.5rem",
                                    fontSize: "0.9rem",
                                    color: "#4b5563",
                                }}
                            >
                                Źródło:{" "}
                                <a
                                    href={n.source_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ color: "#2563eb", textDecoration: "none" }}
                                >
                                    {n.source_url}
                                </a>
                            </p>

                            {n.pdf_url && (
                                <a
                                    href={`http://127.0.0.1:8000${n.pdf_url}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        display: "inline-block",
                                        marginTop: "0.25rem",
                                        padding: "0.45rem 0.9rem",
                                        borderRadius: "999px",
                                        background: "#2563eb",
                                        color: "#f9fafb",
                                        fontSize: "0.85rem",
                                        fontWeight: 500,
                                        textDecoration: "none",
                                    }}
                                >
                                    Pobierz komunikat (PDF)
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
