'use client';

import { AlertCircle } from 'lucide-react';

export function UrgentPanel({ items }: {
    items: {
        id: number;
        title: string;
        date: string;
    }[];
}) {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-[#F4F4F6]">
            <div className="p-4 border-b border-[#F4F4F6] flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="text-[#0C2D48]">Pilne</span>
            </div>

            <div className="p-4 space-y-3">
                {items.length === 0 && (
                    <div className="text-xs text-[#2E2E35] opacity-60">
                        Brak pilnych komunikatów
                    </div>
                )}

                {items.map((item) => (
                    <div
                        key={item.id}
                        className="pb-3 border-b border-[#F4F4F6] last:border-0 last:pb-0"
                    >
                        <div className="flex items-start gap-2 mb-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                                <div className="text-[#2E2E35] text-sm mb-1">
                                    {item.title}
                                </div>
                                <div className="text-[#2E2E35] text-xs opacity-60">
                                    {item.date}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}