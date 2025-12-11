// app/dokumenty/porownaj/[slug]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const API_BASE = "http://127.0.0.1:8000"; // dostosuj jeśli inny

type Version = {
  id: number;
  title: string;
  version: string;
  effective_date: string | null;
  short_description?: string;
};

export default function ComparePage() {
  const params = useParams();
  const slug = params?.slug as string | undefined;
  const [versions, setVersions] = useState<Version[]>([]);
  const [leftId, setLeftId] = useState<number | "">("");
  const [rightId, setRightId] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!slug) return;
    fetch(`${API_BASE}/api/documents/${slug}/versions/`)
      .then((res) => {
        if (!res.ok) throw new Error("Błąd pobierania wersji");
        return res.json();
      })
      .then((data) => {
        setVersions(data);
        // ustaw domyślnie: left = najstarsza, right = najnowsza (jeśli jest lista)
        if (Array.isArray(data) && data.length >= 2) {
          const sorted = data.slice().sort((a: any, b: any) => {
            const da = a.effective_date || a.created_at || "";
            const db = b.effective_date || b.created_at || "";
            return da.localeCompare(db);
          });
          setLeftId(sorted[0].id);
          setRightId(sorted[sorted.length - 1].id);
        }
      })
      .catch(() => setError("Nie udało się pobrać wersji dokumentu."));
  }, [slug]);

  const handleCompare = async () => {
    setError(null);
    if (!leftId || !rightId) {
      setError("Wybierz obie wersje do porównania.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/documents/compare/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ left_id: leftId, right_id: rightId })
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Błąd porównania");
      }
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Błąd porównania");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <button onClick={() => router.back()} className="text-blue-600 mb-4">Powrót</button>
      <h1 className="text-2xl font-semibold mb-4">Porównaj wersje</h1>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm mb-1">Lewy (starsza)</label>
          <select className="w-full p-2 border rounded" value={leftId} onChange={e => setLeftId(Number(e.target.value))}>
            <option value="">-- wybierz --</option>
            {versions.map(v => (
              <option key={v.id} value={v.id}>
                {v.version} {v.effective_date ? `— ${v.effective_date}` : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-1">Prawy (nowsza)</label>
          <select className="w-full p-2 border rounded" value={rightId} onChange={e => setRightId(Number(e.target.value))}>
            <option value="">-- wybierz --</option>
            {versions.map(v => (
              <option key={v.id} value={v.id}>
                {v.version} {v.effective_date ? `— ${v.effective_date}` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button onClick={handleCompare} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">
            {loading ? "Porównuję..." : "Porównaj"}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <style>{`
            .diff-header { background-color: #f3f4f6; font-weight: 600; padding: 12px 8px; }
            .diff-viewer { font-family: 'Courier New', monospace; font-size: 0.875rem; }
            .diff-line { display: flex; border-bottom: 1px solid #e5e7eb; }
            .diff-context { background-color: #f9fafb; }
            .diff-deleted { background-color: #fee2e2; }
            .diff-added { background-color: #dbeafe; }
            .diff-line-num { display: inline-block; width: 50px; padding: 4px 8px; text-align: right; color: #6b7280; background-color: #f3f4f6; border-right: 1px solid #d1d5db; flex-shrink: 0; user-select: none; }
            .diff-line-content { flex: 1; padding: 4px 8px; overflow-x: auto; white-space: pre-wrap; word-break: break-word; }
          `}</style>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border rounded overflow-hidden">
              <div className="diff-header">{result.left.title} (Wersja - {result.left.version})</div>
              <pre className="p-4 overflow-auto max-h-96 whitespace-pre-wrap text-xs">{result.left.content}</pre>
            </div>
            <div className="border rounded overflow-hidden">
              <div className="diff-header">{result.right.title} (Wersja - {result.right.version})</div>
              <pre className="p-4 overflow-auto max-h-96 whitespace-pre-wrap text-xs">{result.right.content}</pre>
            </div>
          </div>

          <div className="border rounded overflow-auto">
            <div className="diff-viewer">
              <div className="diff-header">Różnice</div>
              {result.changes && result.changes.map((change: any, idx: number) => (
                <div key={idx} className={`diff-line ${change.type === "deleted" ? "diff-deleted" : change.type === "added" ? "diff-added" : "diff-context"}`}>
                  <div className="diff-line-num">
                    {change.type === "deleted" ? change.line : change.type === "added" ? change.line : `${change.left_line}`}
                  </div>
                  <div className="diff-line-content">
                    {change.type === "deleted" ? "- " : change.type === "added" ? "+ " : "  "}
                    {change.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
