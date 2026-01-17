"use client";

import { useEffect, useState } from "react";
import OdnList from "../../components/OdnList";

import KoList from "@/components/KoList";

import dynamic from "next/dynamic";


type TabKey = "odn" | "kuratoria";
const OdnMap = dynamic(() => import("../../components/OdnMap"), { ssr: false });

type ODN_MAP_ITEM = {
  id: number;
  name: string;
  city: string;
  address?: string;
  website?: string;
  latitude?: number | string | null;
  longitude?: number | string | null;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";


export default function MapsPage() {
    const [activeTab, setActiveTab] = useState<TabKey>("odn");
const [odnMapItems, setOdnMapItems] = useState<ODN_MAP_ITEM[]>([]);
const [odnMapLoading, setOdnMapLoading] = useState(true);
const [odnMapError, setOdnMapError] = useState<string | null>(null);

useEffect(() => {
  fetch(`${API_BASE}/api/odn/`)
    .then((res) => {
      if (!res.ok) throw new Error("Błąd podczas ładowania ODN do mapy");
      return res.json();
    })
    .then(setOdnMapItems)
    .catch(() => setOdnMapError("Nie udało się załadować ODN do mapy."))
    .finally(() => setOdnMapLoading(false));
}, []);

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
                    {activeTab === "odn" && (
  <section aria-label="ODN" className="space-y-6">
    {odnMapLoading ? (
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Ładowanie mapy ODN…</p>
      </div>
    ) : odnMapError ? (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {odnMapError}
      </div>
    ) : (
      <OdnMap items={odnMapItems} />
    )}

    {/* NIE RUSZAMY istniejącej listy */}
    <OdnList />
  </section>
)}



                    {/* Zawartość zakładek */}
                    {/* {activeTab === "odn" && (
                        <section aria-label="Lista ODN" className="space-y-3">
                            <OdnList />
                        </section>
                    )} */}

                    {activeTab === "kuratoria" && (
                        <section aria-label="Lista kuratoriów">
                            <KoList/>
                        </section>
                    )}
                </section>
            </div>
        </main>
    );
}
