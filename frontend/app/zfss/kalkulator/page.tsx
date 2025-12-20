'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

type BenefitType =
    | 'dofinansowanie_wypoczynku'
    | 'dzialalnosc_sportowo_rekreacyjna'
    | 'dzialalnosc_kulturalno_oswiatowa'
    | 'pomoc_rzeczowa_lub_finansowa';

type CalcResponse = {
    typ_swiadczenia: BenefitType;
    limit: string;
    dochod_na_osobe: string;
    prog_label: string;
    procent_dofinansowania: number;
    maksymalna_kwota_dofinansowania: string;
    progi: { label: string; percent: number }[];
};

const API_CALC_URL = 'http://127.0.0.1:8000/api/calculate/';

const formatMoney = (value: string) => {
    const num = Number(value);
    if (Number.isNaN(num)) return value;
    return num.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł';
};

export default function ZfssCalculatorPage() {
    const [typ, setTyp] = useState<BenefitType>('dofinansowanie_wypoczynku');
    const [dochod, setDochod] = useState<string>('');
    const [osoby, setOsoby] = useState<string>('1');

    const [result, setResult] = useState<CalcResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const canCalculate = useMemo(() => {
        if (dochod.trim() === '') return false;
        const dochodNum = Number(dochod);
        const osobyNum = Number(osoby);
        if (!Number.isFinite(dochodNum) || dochodNum < 0) return false;
        if (!Number.isInteger(osobyNum) || osobyNum <= 0) return false;
        return true;
    }, [dochod, osoby]);

    useEffect(() => {
        setError(null);

        if (!canCalculate) {
            setResult(null);
            return;
        }

        const timer = setTimeout(async () => {
            setIsLoading(true);
            try {
                const res = await fetch(API_CALC_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        typ_swiadczenia: typ,
                        dochod_miesieczny_netto: dochod,
                        liczba_osob: osoby,
                    }),
                });

                const data = await res.json();
                if (!res.ok) {
                    setResult(null);
                    setError(data?.error || data?.detail || 'Błąd serwera');
                    return;
                }

                setResult(data as CalcResponse);
            } catch {
                setResult(null);
                setError('Błąd połączenia z serwerem');
            } finally {
                setIsLoading(false);
            }
        }, 250);

        return () => clearTimeout(timer);
    }, [typ, dochod, osoby, canCalculate]);

    return (
        <main className="p-6 bg-gray-100 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <div className="mb-4">
                    <Link href="/zfss" className="text-sm text-[#0C2D48] hover:underline">
                        ← Powrót do Świadczeń socjalnych
                    </Link>
                </div>

                <h1 className="text-2xl font-bold text-gray-800 mb-1">Kalkulator świadczeń ZFŚS</h1>
                <p className="text-gray-600 mb-6">
                    Oblicz wysokość świadczenia według obowiązujących progów i limitów regulaminowych.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* LEFT */}
                    <section className="bg-white p-6 rounded shadow-lg">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-lg font-semibold text-gray-800">Parametry obliczeniowe</span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium text-gray-700">Rodzaj świadczenia</label>
                                <select
                                    value={typ}
                                    onChange={(e) => setTyp(e.target.value as BenefitType)}
                                    className="border border-gray-300 p-3 w-full rounded-md focus:ring-blue-500 focus:border-blue-500 bg-white"
                                >
                                    <option value="dofinansowanie_wypoczynku">Dofinansowanie wypoczynku</option>
                                    <option value="dzialalnosc_sportowo_rekreacyjna">Działalność sportowo-rekreacyjna</option>
                                    <option value="dzialalnosc_kulturalno_oswiatowa">Działalność kulturalno-oświatowa</option>
                                    <option value="pomoc_rzeczowa_lub_finansowa">Pomoc rzeczowa lub finansowa</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-1 font-medium text-gray-700">
                                    Miesięczny dochód netto gospodarstwa domowego (zł)
                                </label>
                                <input
                                    value={dochod}
                                    onChange={(e) => setDochod(e.target.value)}
                                    inputMode="decimal"
                                    placeholder="np. 4500"
                                    className="border border-gray-300 p-3 w-full rounded-md focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-1 font-medium text-gray-700">Liczba osób w gospodarstwie domowym</label>
                                <input
                                    value={osoby}
                                    onChange={(e) => setOsoby(e.target.value)}
                                    inputMode="numeric"
                                    className="border border-gray-300 p-3 w-full rounded-md focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div className="p-4 rounded-md border border-blue-200 bg-blue-50 text-sm text-blue-900">
                                Wysokość świadczenia jest obliczana na podstawie dochodu na osobę w gospodarstwie domowym oraz
                                obowiązujących progów regulaminowych.
                            </div>

                            {error && <div className="p-3 bg-red-100 text-red-700 rounded-md">{error}</div>}
                        </div>
                    </section>

                    {/* RIGHT */}
                    <section className="bg-white p-6 rounded shadow-lg">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-lg font-semibold text-gray-800">Wynik obliczeń</span>
                            {isLoading && <span className="text-sm text-gray-500">liczę…</span>}
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="text-sm text-gray-500">Dochód na osobę</div>
                                <div className="text-xl font-semibold text-gray-800">
                                    {result ? formatMoney(result.dochod_na_osobe) : '0.00 zł'}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500 mb-1">Próg dochodowy</div>
                                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                    {result ? result.prog_label : 'Bardzo niski dochód'}
                  </span>
                                    <span className="text-sm text-gray-700">
                    {result ? `${result.procent_dofinansowania}% dofinansowania` : '80% dofinansowania'}
                  </span>
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500">Maksymalny limit dla wybranego świadczenia</div>
                                <div className="text-gray-800 font-semibold">{result ? `${result.limit} zł` : '—'}</div>
                            </div>

                            <div className="border border-green-200 bg-green-50 rounded-md p-5">
                                <div className="text-sm text-green-800 mb-1">Maksymalna kwota dofinansowania</div>
                                <div className="text-3xl font-bold text-green-900">
                                    {result ? formatMoney(result.maksymalna_kwota_dofinansowania) : '0.00 zł'}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm text-gray-500 mb-2">Obowiązujące progi dochodowe</div>
                                <div className="space-y-2">
                                    {(result?.progi ?? [
                                        { label: 'Do 2500 zł', percent: 80 },
                                        { label: 'Do 3500 zł', percent: 60 },
                                        { label: 'Do 5000 zł', percent: 40 },
                                        { label: 'Powyżej 5000 zł', percent: 20 },
                                    ]).map((p) => (
                                        <div key={p.label} className="flex items-center justify-between bg-gray-50 rounded-md px-4 py-2">
                                            <span className="text-sm text-gray-800">{p.label}</span>
                                            <span className="text-sm font-semibold text-gray-800">{p.percent}%</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {!canCalculate && (
                                <div className="text-xs text-gray-500">
                                    Wpisz dochód i liczbę osób, aby zobaczyć wynik (obliczenia robi backend).
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
