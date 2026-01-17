"use client";

import { useState } from "react";
import OdnList from "../../components/OdnList";
import dynamic from "next/dynamic";

const InstitutionsMap = dynamic(
    () => import("@/components/InstitutionsMap"),
    { ssr: false }
);



type TabKey = "odn" | "kuratoria";

export default function MapsPage() {
    const [activeTab, setActiveTab] = useState<TabKey>("odn");

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-5xl px-6 py-8">
                {/* Nagłówek strony */}
                <header className="mb-6 flex flex-col gap-2">
                    <h1 className="text-2xl font-semibold text-slate-900">
                        Mapy instytucji
                    </h1>
                    <p className="max-w-3xl text-sm text-slate-600">
                        W tym module znajdziesz oficjalne instytucje wspierające
                        nauczycieli (ODN, kuratoria). Wybierz zakładkę, aby wyświetlić
                        listę instytucji.
                    </p>
                </header>

                {/* Karta z zakładkami + treścią */}
                <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                    {/* Zakładki */}
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 p-1 text-xs">
                            <button
                                type="button"
                                onClick={() => setActiveTab("odn")}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                                    activeTab === "odn"
                                        ? "bg-white text-slate-900 shadow-sm"
                                        : "text-slate-500 hover:text-slate-800"
                                }`}
                            >
                                Ośrodki doskonalenia nauczycieli
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTab("kuratoria")}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                                    activeTab === "kuratoria"
                                        ? "bg-white text-slate-900 shadow-sm"
                                        : "text-slate-500 hover:text-slate-800"
                                }`}
                            >
                                Kuratoria oświaty
                            </button>
                        </div>


                    </div>

                    <div className="mb-4 h-px w-full bg-slate-100" />

                    {/* Zawartość zakładek */}
                    {activeTab === "odn" && (
                        <section aria-label="Lista ODN" className="space-y-3">
                            <OdnList />
                        </section>
                    )}

                    {activeTab === "kuratoria" && (
                        <section aria-label="Lista kuratoriów" className="space-y-4">
                            {/* Mapa Polski */}
                            <InstitutionsMap />

                            {/* Placeholder pod listę */}
                            <p className="text-sm text-slate-600">
                                Zakładka <span className="font-medium">„Kuratoria”</span>{" "}
                                prezentuje lokalizacje kuratoriów na mapie Polski.
                            </p>
                        </section>
                    )}

                </section>
            </div>
        </main>
    );
}
