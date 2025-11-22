"use client";

import { useEffect, useMemo, useState } from "react";

type Category = { id: number; key: string; name: string };

const LS_KEY = "teacherMessageCategoryPrefs";

function loadPrefs(): Record<string, boolean> {
    if (typeof window === "undefined") return {};
    try {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function savePrefs(prefs: Record<string, boolean>) {
    localStorage.setItem(LS_KEY, JSON.stringify(prefs));
}

export default function MessageCategoriesSettingsPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [prefs, setPrefs] = useState<Record<string, boolean>>(() => loadPrefs());
    const [loading, setLoading] = useState(true);

    // po pobraniu kategorii ustaw domyślne true, jeśli nie ma wpisu w prefs
    const effectivePrefs = useMemo(() => {
        const next = { ...prefs };
        categories.forEach((c) => {
            if (next[c.key] === undefined) next[c.key] = true; // domyślnie włączone
        });
        return next;
    }, [prefs, categories]);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await fetch("http://localhost:8000/message-categories/categories/");
                const data = await res.json();
                setCategories(data);
            } finally {
                setLoading(false);
            }
        };
        loadCategories();
    }, []);

    // zapis do LS przy każdej zmianie prefs (już po domyślnym uzupełnieniu)
    useEffect(() => {
        if (!loading) savePrefs(effectivePrefs);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [effectivePrefs, loading]);

    const toggle = (cat: Category) => {
        setPrefs((prev) => {
            const next = { ...prev, [cat.key]: !effectivePrefs[cat.key] };
            return next;
        });
    };

    if (loading) return <div className="p-6">Ładowanie kategorii...</div>;

    return (
        <div className="p-6 max-w-xl space-y-4">
            <h1 className="text-2xl font-semibold">Kategorie komunikatów</h1>
            <p className="text-sm opacity-80">
                Wybierz, które kategorie informacji chcesz otrzymywać.
            </p>

            <div className="space-y-3">
                {categories.map((cat) => {
                    const enabled = effectivePrefs[cat.key];

                    return (
                        <div
                            key={cat.id}
                            className="flex items-center justify-between rounded-xl border p-3"
                        >
                            <div>
                                <div className="font-medium">{cat.name}</div>
                                <div className="text-xs opacity-70">klucz: {cat.key}</div>
                            </div>

                            <button
                                onClick={() => toggle(cat)}
                                className={`px-3 py-1 rounded-full text-sm transition ${
                                    enabled ? "bg-green-600 text-white" : "bg-gray-300 text-gray-700"
                                }`}
                                aria-pressed={enabled}
                            >
                                {enabled ? "Włączone" : "Wyłączone"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
