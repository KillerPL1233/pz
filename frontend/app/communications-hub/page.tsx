"use client";

import { useState } from "react";
import { FilterPanel } from "./components/FilterPanel";
import { UrgentPanel } from "./components/UrgentPanel";

export default function CommunicationsHubPage() {
    const [filters, setFilters] = useState({
        sources: { mein: false, ko: false, jst: false },
        tags: { finanse: false, kadry: false, programy: false, rekrutacja: false }
    });

    const urgentItems = [
        { id: 1, title: "Nowe wytyczne dotyczące finansowania szkół", date: "18.11.2025" },
        { id: 2, title: "Zmiany w programie nauczania od 01.12.2025", date: "17.11.2025" },
        { id: 3, title: "Termin składania sprawozdań został skrócony", date: "16.11.2025" }
    ];

    const allMessages = [
        {
            id: 1,
            title: "Procedury finansowe na rok 2026",
            source: "mein",
            tags: ["finanse"]
        },
        {
            id: 2,
            title: "Zmiany kadrowe w placówkach",
            source: "ko",
            tags: ["kadry"]
        },
        {
            id: 3,
            title: "Nowe programy nauczania",
            source: "jst",
            tags: ["programy"]
        },
        {
            id: 4,
            title: "Rekrutacja nauczycieli",
            source: "mein",
            tags: ["rekrutacja"]
        },
        {
            id: 5,
            title: "Aktualizacja budżetów JST",
            source: "jst",
            tags: ["finanse"]
        }
    ];

    const activeSources = Object.entries(filters.sources)
        .filter(([_, v]) => v)
        .map(([k]) => k);

    const activeTags = Object.entries(filters.tags)
        .filter(([_, v]) => v)
        .map(([k]) => k);

    const filteredMessages = allMessages.filter((msg) => {
        const sourceMatch =
            activeSources.length === 0 || activeSources.includes(msg.source);

        const tagMatch =
            activeTags.length === 0 || msg.tags.some((t) => activeTags.includes(t));

        return sourceMatch && tagMatch;
    });

    return (
        <div className="flex gap-6">
            <FilterPanel onFilterChange={(f: any) => setFilters(f)} />

            <div className="flex-1 space-y-2">
                <p className="font-medium">Lista komunikatów ({filteredMessages.length})</p>

                {filteredMessages.map((msg) => (
                    <div
                        key={msg.id}
                        className="p-4 bg-white border border-[#F4F4F6] rounded-lg shadow-sm text-sm"
                    >
                        <p className="text-[#0C2D48] font-medium">{msg.title}</p>
                        <p className="text-xs text-[#2E2E35] opacity-60">
                            Źródło: {msg.source.toUpperCase()} • Tagi: {msg.tags.join(", ")}
                        </p>
                    </div>
                ))}

                {filteredMessages.length === 0 && (
                    <p className="text-sm text-[#2E2E35] opacity-60">Brak wyników filtrowania.</p>
                )}
            </div>

            <div className="w-80">
                <UrgentPanel items={urgentItems} />
            </div>
        </div>
    );
}