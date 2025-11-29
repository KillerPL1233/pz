"use client";

import { useEffect, useState } from "react";
import { FiExternalLink, FiFileText } from "react-icons/fi";
import { FilterPanel } from "./components/FilterPanel";
import { UrgentPanel } from "./components/UrgentPanel";

const API_BASE = "http://127.0.0.1:8000";

type Communication = {
    id: number;
    title: string;
    content: string;
    tags: string;
    source: string;
    source_url: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    created_at: string;
};

export default function CommunicationsHubPage() {
    const [items, setItems] = useState<Communication[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [filters, setFilters] = useState({
        sources: { mein: false, ko: false, jst: false },
        tags: { finanse: false, kadry: false, programy: false, rekrutacja: false },
    });

    const urgentItems = [
        { id: 1, title: "Nowe wytyczne dotyczące finansowania szkół", date: "18.11.2025" },
        { id: 2, title: "Zmiany w programie nauczania od 01.12.2025", date: "17.11.2025" },
        { id: 3, title: "Termin składania sprawozdań został skrócony", date: "16.11.2025" },
    ];

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/notifications/communications/`);
                if (!res.ok) throw new Error("Nie udało się pobrać komunikatów.");
                const data: Communication[] = await res.json();
                setItems(data.filter((i) => i.status === "APPROVED"));
            } catch (err: any) {
                setError(err.message ?? "Wystąpił błąd.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const activeSources = Object.entries(filters.sources)
        .filter(([_, v]) => v)
        .map(([k]) => k);

    const activeTags = Object.entries(filters.tags)
        .filter(([_, v]) => v)
        .map(([k]) => k);

    const filteredItems = items.filter((item) => {
        const sourceMatch = activeSources.length === 0 || activeSources.includes(item.source);
        const tagMatch =
            activeTags.length === 0 ||
            item.tags.split(",").some((t) => activeTags.includes(t.trim()));
        return sourceMatch && tagMatch;
    });

    return (
        <div className="flex gap-6 max-w-6xl mx-auto p-6">
            <FilterPanel onFilterChange={(f: any) => setFilters(f)} />

            <div className="flex-1 space-y-4">
                <h1 className="text-2xl font-bold mb-4">Hub komunikatów</h1>

                {loading && (
                    <p className="text-sm text-gray-500">Ładowanie komunikatów...</p>
                )}

                {error && (
                    <p className="text-red-600 text-sm">{error}</p>
                )}

                {!loading && !error && filteredItems.length === 0 && (
                    <p className="text-sm text-gray-500">
                        Brak zatwierdzonych komunikatów do wyświetlenia.
                    </p>
                )}

                {!loading && !error && filteredItems.length > 0 && (
                    <ul className="space-y-3">
                        {filteredItems.map((item) => (
                            <li
                                key={item.id}
                                className="border rounded p-4 bg-white shadow-sm space-y-1"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="font-semibold text-black">{item.title}</h2>
                                    <span className="text-xs text-gray-500">
                    {new Date(item.created_at).toLocaleDateString("pl-PL", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                    })}
                  </span>
                                </div>

                                <p className="text-sm text-gray-800 whitespace-pre-wrap">
                                    {item.content}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-2 text-xs">
                                    {item.tags &&
                                        item.tags
                                            .split(",")
                                            .map((tag) => tag.trim())
                                            .filter(Boolean)
                                            .map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700"
                                                >
                          #{tag}
                        </span>
                                            ))}
                                </div>

                                <div className="flex justify-end space-x-4 mt-2">
                                    <a
                                        href={item.source_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-800 hover:text-gray-500"
                                    >
                                        <FiExternalLink size={18} />
                                    </a>

                                    <a
                                        href={`${API_BASE}/api/notifications/communications/${item.id}/pdf/`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-800 hover:text-gray-500"
                                    >
                                        <FiFileText size={18} />
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="w-80">
                <UrgentPanel items={urgentItems} />
            </div>
        </div>
    );
}