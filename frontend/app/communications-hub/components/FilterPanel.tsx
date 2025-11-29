"use client";

import { Filter, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function FilterPanel({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
    const [expandedSources, setExpandedSources] = useState(true);
    const [expandedTags, setExpandedTags] = useState(true);

    const [sources, setSources] = useState({
        mein: false,
        ko: false,
        jst: false,
    });

    const [tags, setTags] = useState({
        finanse: false,
        kadry: false,
        programy: false,
        rekrutacja: false,
    });

    const applyFilters = () => {
        onFilterChange({
            sources,
            tags
        });
    };

    const clearFilters = () => {
        const clearedSources = { mein: false, ko: false, jst: false };
        const clearedTags = { finanse: false, kadry: false, programy: false, rekrutacja: false };

        setSources(clearedSources);
        setTags(clearedTags);

        onFilterChange({
            sources: clearedSources,
            tags: clearedTags
        });
    };

    return (
        <aside className="w-72 bg-white rounded-lg shadow-sm border border-[#F4F4F6] h-fit sticky top-4">
            <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
                <Filter className="w-5 h-5 text-[#0C2D48]" />
                <span className="text-[#0C2D48]">Filtry</span>
            </div>

            <div className="border-b border-[#F4F4F6]">
                <button
                    onClick={() => setExpandedSources((prev) => !prev)}
                    className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
                >
                    <span className="text-[#2E2E35]">Źródła</span>
                    {expandedSources ? (
                        <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
                    ) : (
                        <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
                    )}
                </button>

                {expandedSources && (
                    <div className="px-4 pb-4 space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={sources.mein}
                                onChange={(e) => setSources((p) => ({ ...p, mein: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">MEiN</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={sources.ko}
                                onChange={(e) => setSources((p) => ({ ...p, ko: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">Kuratorium Oświaty</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={sources.jst}
                                onChange={(e) => setSources((p) => ({ ...p, jst: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">JST</span>
                        </label>
                    </div>
                )}
            </div>

            <div className="border-b border-[#F4F4F6]">
                <button
                    onClick={() => setExpandedTags((prev) => !prev)}
                    className="w-full p-4 flex items-center justify-between hover:bg-[#F4F4F6] transition-colors"
                >
                    <span className="text-[#2E2E35]">Tagi</span>
                    {expandedTags ? (
                        <ChevronUp className="w-4 h-4 text-[#2E2E35]" />
                    ) : (
                        <ChevronDown className="w-4 h-4 text-[#2E2E35]" />
                    )}
                </button>

                {expandedTags && (
                    <div className="px-4 pb-4 space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={tags.finanse}
                                onChange={(e) => setTags((p) => ({ ...p, finanse: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">Finanse</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={tags.kadry}
                                onChange={(e) => setTags((p) => ({ ...p, kadry: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">Kadry</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={tags.programy}
                                onChange={(e) => setTags((p) => ({ ...p, programy: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">Programy nauczania</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={tags.rekrutacja}
                                onChange={(e) => setTags((p) => ({ ...p, rekrutacja: e.target.checked }))}
                                className="w-4 h-4 rounded border-[#F4F4F6] text-[#0C2D48]"
                            />
                            <span className="text-[#2E2E35]">Rekrutacja</span>
                        </label>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-[#F4F4F6] flex gap-2">
                <button
                    onClick={applyFilters}
                    className="flex-1 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors"
                >
                    Zastosuj
                </button>

                <button
                    onClick={clearFilters}
                    className="px-4 py-2 border border-[#F4F4F6] rounded-lg hover:bg-[#F4F4F6] transition-colors text-[#2E2E35]"
                >
                    Wyczyść
                </button>
            </div>
        </aside>
    );
}