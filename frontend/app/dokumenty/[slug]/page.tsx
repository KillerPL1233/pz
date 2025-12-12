"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

const API_BASE = "http://127.0.0.1:8000";

// Dostosuj to do DocumentDetailSerializer
type DocumentDetailFromApi = {
    id: number;
    title: string;
    slug: string;
    source: string;
    version: string;
    effective_date: string | null;
    number: string;
    status: string;
    publisher?: string | null;
    content?: string | null;
};

export default function DocumentDetailPage() {
    const params = useParams<{ slug: string }>();
    const router = useRouter();
    const slug = params?.slug as string | undefined;

    const [doc, setDoc] = useState<DocumentDetailFromApi | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // wersje do porównania (wpisywane ręcznie)
    const [fromVersion, setFromVersion] = useState("");
    const [toVersion, setToVersion] = useState("");

    useEffect(() => {
        if (!slug) return;

        const load = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await fetch(`${API_BASE}/api/documents/${slug}/`);
                if (!res.ok) throw new Error("Nie udało się pobrać dokumentu.");
                const data: DocumentDetailFromApi = await res.json();
                setDoc(data);
                // domyślnie ustaw wersję docelową na aktualną
                setToVersion(data.version || "");
            } catch (err: any) {
                setError(err.message ?? "Wystąpił błąd podczas ładowania dokumentu.");
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [slug]);

    const handleBack = () => {
        router.back();
    };

    const handleExport = (format: "pdf" | "csv") => {
        if (!doc) return;

        if (!fromVersion || !toVersion) {
            alert("Podaj obie wersje (od i do), które chcesz porównać.");
            return;
        }

        const url = `${API_BASE}/api/documents/compare-export/?slug=${slug}&from_version=${fromVersion}&to_version=${toVersion}&export_format=${format}`;

        // pdf otworzy się w nowej karcie (inline), csv zwykle się pobierze
        window.open(url, "_blank");
    };

    if (!slug) {
        return (
            <div className="p-8">
                <p>Brak identyfikatora dokumentu.</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="p-8">
                <p>Ładowanie dokumentu...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8">
                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-4"
                >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Powrót do listy dokumentów</span>
                </button>
                <p className="text-red-600 text-sm">{error}</p>
            </div>
        );
    }

    if (!doc) {
        return (
            <div className="p-8">
                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-4"
                >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Powrót do listy dokumentów</span>
                </button>
                <p>Nie znaleziono dokumentu.</p>
            </div>
        );
    }

    const isArchive = doc.status?.toLowerCase().includes("archiw");
    const statusLabel = isArchive ? "Archiwalne" : "Aktualne";
    const statusClass = isArchive
        ? "inline-flex items-center px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700"
        : "inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-100 text-green-800";

    return (
        <div className="p-8">
            <button
                onClick={handleBack}
                className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-6"
            >
                <ChevronLeft className="w-4 h-4" />
                <span>Powrót do listy dokumentów</span>
            </button>

            <div className="bg-white rounded-lg border border-[#F4F4F6] p-6 mb-6">
                <h1 className="text-lg md:text-xl font-semibold text-[#0C2D48] mb-6">
                    {doc.title}
                </h1>

                <div className="grid md:grid-cols-4 gap-x-16 gap-y-6 text-sm text-[#2E2E35]">
                    <div>
                        <div className="text-xs opacity-60 mb-1">Źródło</div>
                        <div>{doc.source || "-"}</div>
                    </div>

                    <div>
                        <div className="text-xs opacity-60 mb-1">Wersja (bieżąca)</div>
                        <div>{doc.version || "-"}</div>
                    </div>

                    <div>
                        <div className="text-xs opacity-60 mb-1">Data obowiązywania</div>
                        <div>{doc.effective_date || "-"}</div>
                    </div>

                    <div>
                        <div className="text-xs opacity-60 mb-1">Numer rozporządzenia</div>
                        <div>{doc.number || "-"}</div>
                    </div>

                    <div>
                        <div className="text-xs opacity-60 mb-1">Status</div>
                        <span className={statusClass}>{statusLabel}</span>
                    </div>
                </div>

                {/* PROSTY BLOK DO EKSPORTU ZMIAN */}
                <div className="mt-6 border-t border-[#F4F4F6] pt-4">
                    <h2 className="text-sm font-semibold text-[#0C2D48] mb-3">
                        Eksport zestawienia zmian
                    </h2>
                    <p className="text-xs text-[#2E2E35] opacity-70 mb-3">
                        Podaj numery wersji, które chcesz porównać (np. 2.0 i 2.1), a
                        następnie wybierz format eksportu.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex flex-col">
                            <label className="text-xs opacity-70 mb-1">Wersja „od”</label>
                            <input
                                type="text"
                                value={fromVersion}
                                onChange={(e) => setFromVersion(e.target.value)}
                                className="border border-[#D0D5DD] rounded px-2 py-1 text-sm"
                                placeholder="np. 2.0"
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="text-xs opacity-70 mb-1">Wersja „do”</label>
                            <input
                                type="text"
                                value={toVersion}
                                onChange={(e) => setToVersion(e.target.value)}
                                className="border border-[#D0D5DD] rounded px-2 py-1 text-sm"
                                placeholder="np. 2.1"
                            />
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                onClick={() => handleExport("pdf")}
                                className="px-4 py-2 text-xs rounded bg-[#0C2D48] text-white hover:bg-[#12375a] transition-colors"
                            >
                                Eksportuj PDF
                            </button>
                            <button
                                onClick={() => handleExport("csv")}
                                className="px-4 py-2 text-xs rounded border border-[#0C2D48] text-[#0C2D48] hover:bg-[#F4F4F6] transition-colors"
                            >
                                Eksportuj CSV
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-[#F4F4F6] p-6">
                <h2 className="text-base font-semibold text-[#0C2D48] mb-4">
                    Treść dokumentu
                </h2>

                <div className="text-sm text-[#2E2E35] leading-relaxed whitespace-pre-wrap">
                    {doc.content || "Treść dokumentu nie została jeszcze dodana."}
                </div>
            </div>
        </div>
    );
}
