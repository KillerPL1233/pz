"use client";

import { useMemo, useEffect, useState } from "react";
import OdnList from "../../components/OdnList";
import dynamic from "next/dynamic";

const InstitutionsMap = dynamic(
    () => import("@/components/InstitutionsMap"),
    { ssr: false }
);



import KoList from "@/components/KoList";

import dynamic from "next/dynamic";


type TabKey = "odn" | "kuratoria";

type Filters = {
  city: string;
  radiusKm: number;
  enabled: boolean;
};

export default function MapsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("odn");
  const [listKey, setListKey] = useState(0);

  // Lista miast z API (dla aktualnej zakładki)
  const [cities, setCities] = useState<string[]>([]);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState<string | null>(null);

  // Input + "faktycznie wybrane" miasto z listy
  const [cityInput, setCityInput] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("");

  const [radiusInput, setRadiusInput] = useState(50);

  const [filters, setFilters] = useState<Filters>({
    city: "",
    radiusKm: 50,
    enabled: false,
  });

  const instType = activeTab === "odn" ? "ODN" : "KO";
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";




  useEffect(() => {
    let cancelled = false;

<<<<<<< HEAD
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
=======
    async function fetchCities() {
      setCitiesLoading(true);
      setCitiesError(null);
  try {
        const res = await fetch(
         `${API_BASE}/api/cities/?type=${instType}`,
          { cache: "no-store" }
        );

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        if (!cancelled) setCities(Array.isArray(data) ? data : []);
      } catch {
        if (!cancelled) setCitiesError("Nie udało się pobrać listy miast.");
        if (!cancelled) setCities([]);
      } finally {
        if (!cancelled) setCitiesLoading(false);
      }
    }

    fetchCities();

    return () => {
      cancelled = true;
    };
  }, [instType]);

  // Reset inputu/wyboru po zmianie zakładki
  useEffect(() => {
    setCityInput("");
    setSelectedCity("");
    // nie kasujemy radiusu, ale jak chcesz:
    // setRadiusInput(50);
  }, [activeTab]);

  // Mapowanie miast: lower -> oryginalna nazwa
  const citiesMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of cities) m.set(c.trim().toLowerCase(), c);
    return m;
  }, [cities]);

  const acceptIfFromList = (value: string) => {
    const key = value.trim().toLowerCase();
    const match = citiesMap.get(key);
    if (match) {
      setSelectedCity(match); // "wybrane z listy"
      setCityInput(match); // ujednolicamy zapis w polu
    } else {
      setSelectedCity(""); // nie jest wybrane
    }
  };

  const canSearch = useMemo(() => {
    return selectedCity.length > 0 && radiusInput > 0;
  }, [selectedCity, radiusInput]);

  const applyFilters = () => {
    if (!selectedCity) {
      alert("Wpisz i wybierz miasto z listy.");
      return;
    }
    if (!radiusInput || radiusInput <= 0) {
      alert("Podaj poprawny promień w km.");
      return;
    }

    setListKey((k) => k + 1);
    setFilters({ city: selectedCity, radiusKm: radiusInput, enabled: true });
  };

  const clearFilters = () => {
    setListKey((k) => k + 1);
    setCityInput("");
    setSelectedCity("");
    setRadiusInput(50);
    setFilters({ city: "", radiusKm: 50, enabled: false });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Nagłówek strony */}
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-slate-900">
            Mapy instytucji
          </h1>
          <p className="max-w-3xl text-sm text-slate-600">
            W tym module znajdziesz oficjalne instytucje wspierające nauczycieli
            (ODN, kuratoria). Wybierz zakładkę, aby wyświetlić listę instytucji.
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
>>>>>>> 00f2824c525aa0529de2e753d928a3cf7e06f723
            </div>
          </div>

          {/* Pasek filtrów */}
          <div className="flex flex-col gap-2 md:flex-row md:items-end">
            <label className="flex flex-col text-xs text-slate-600">
              Miasto
              <input
                list="cities-list"
                value={cityInput}
                onChange={(e) => {
                  const v = e.target.value;
                  setCityInput(v);
                  acceptIfFromList(v);
                }}
                onBlur={() => acceptIfFromList(cityInput)}
                placeholder={
                  citiesLoading ? "Ładowanie..." : "Zacznij pisać i wybierz z listy"
                }
                className={`mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 outline-none
                  ${
                    selectedCity || !cityInput
                      ? "border-slate-200 focus:border-slate-300"
                      : "border-red-300 focus:border-red-400"
                  }`}
                disabled={citiesLoading}
              />

              <datalist id="cities-list">
                {cities.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>

              {citiesError && (
                <span className="mt-1 text-xs text-red-600">{citiesError}</span>
              )}

              {cityInput && !selectedCity && !citiesLoading && !citiesError && (
                <span className="mt-1 text-xs text-red-600">
                  Musisz wybrać miasto z listy.
                </span>
              )}
            </label>

            <label className="flex flex-col text-xs text-slate-600">
              Promień (km)
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="range"
                  min={1}
                  max={500}
                  value={radiusInput}
                  onChange={(e) => setRadiusInput(Number(e.target.value))}
                  className="w-44"
                />
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={radiusInput}
                  onChange={(e) => setRadiusInput(Number(e.target.value))}
                  className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900 outline-none focus:border-slate-300"
                />
              </div>
            </label>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={applyFilters}
                disabled={!canSearch}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  canSearch
                    ? "bg-slate-900 text-white hover:bg-slate-800"
                    : "cursor-not-allowed bg-slate-200 text-slate-500"
                }`}
              >
                Szukaj
              </button>
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Wyczyść
              </button>
            </div>
          </div>

          <div className="mb-4 mt-4 h-px w-full bg-slate-100" />

          {filters.enabled && (
            <div className="mb-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
              Filtr: <span className="font-medium">{filters.city}</span>,{" "}
              <span className="font-medium">{filters.radiusKm} km</span>
            </div>
          )}

          {/* Zawartość zakładek */}
          {activeTab === "odn" && (
            <section aria-label="Lista ODN" className="space-y-3">
              <OdnList key={`odn-${listKey}`} filters={filters} />
            </section>
          )}

          {activeTab === "kuratoria" && (
            <section aria-label="Lista kuratoriów">
              <KoList key={`ko-${listKey}`} filters={filters} />
            </section>
          )}
        </section>
      </div>
    </main>
  );
}
