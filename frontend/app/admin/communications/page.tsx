"use client";

import { useEffect, useState } from "react";
import { FiExternalLink, FiFileText } from "react-icons/fi"
const API_BASE = "http://127.0.0.1:8000";

type Communication = {
  id: number;
  title: string;
  content: string;
  tags: string;
  source_url: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  created_at: string;
};

export default function CommunicationsHubPage() {
  const [items, setItems] = useState<Communication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/api/notifications/communications/`
        );
        if (!res.ok) {
          throw new Error("Nie udało się pobrać komunikatów.");
        }
        const data = await res.json();
        setItems(data);
      } catch (err: any) {
        setError(err.message ?? "Wystąpił błąd.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <p>Ładowanie komunikatów...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 text-sm">{error}</p>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Hub komunikatów</h1>

      {items.length === 0 && (
        <p className="text-sm text-gray-500">
          Brak zatwierdzonych komunikatów do wyświetlenia.
        </p>
      )}

      <ul className="space-y-3">
        {items.map(item => (
          <li
            key={item.id}
            className="border rounded p-4 bg-white shadow-sm space-y-1"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-black">{item.title}</h2>
              <span className="text-xs text-gray-500">
                {new Date(item.created_at).toLocaleDateString("pl-PL", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            <p className="text-sm text-gray-800 whitespace-pre-wrap">
              {item.content}
            </p>

            <div className="flex flex-wrap gap-2 mt-2 text-xs">
              {item.tags &&
                item.tags
                  .split(",")
                  .map(tag => tag.trim())
                  .filter(Boolean)
                  .map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700"
                    >
                      #{tag}
                    </span>
                  ))}
            </div>

            
          <div className="flex justify-end space-x-4">

                  <a
                    href={item.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Zobacz źródło"
                    className="text-gray-800 hover:text-gray-500 cursor-pointer transition-colors duration-200"
                  >
                    <FiExternalLink size={18} />
                  </a>


                  <a
                    href={`http://127.0.0.1:8000/api/communications/${item.id}/pdf/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Pobierz PDF"
                    className="text-gray-800 hover:text-gray-500 cursor-pointer transition-colors duration-200"
                  >
                    <FiFileText size={18} />
                  </a>
</div>

          </li>
        ))}
      </ul>
    </main>
  );
}
