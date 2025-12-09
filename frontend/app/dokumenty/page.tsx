"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Star, Download, GitCompare } from "lucide-react";
// jeśli masz taki komponent, możesz go odkomentować
// import { FilterPanelKB } from "../../components/ui/FilterPanelKB";

const API_BASE = "http://127.0.0.1:8000";

type CategoryFromApi = {
  id: number;
  name: string;
  slug: string;
  description: string;
};

type DocumentFromApi = {
  id: number;
  title: string;
  slug: string;
  category: string | null;
  short_description: string;
  source: string;
  version: string;
  effective_date: string | null;
  number: string;
  status: string;
  is_new: boolean;
  is_updated: boolean;
  file: string | null;
  created_at: string;
};

type UIDocument = {
  id: number;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  source: string;
  version: string;
  date: string;
  regulation: string;
};

const categoryTitles: Record<string, string> = {
  "podstawa-programowa": "Podstawa programowa",
  "akty-prawne": "Akty prawne",
  "wzory-dokumentow": "Wzory dokumentów",
  procedury: "Procedury",
  "awans-zawodowy": "Awans zawodowy",
  "materialy-szkolenia": "Materiały i szkolenia",
};

export default function DocumentsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();


  const category = searchParams.get("category") as string | null;
  const [categories, setCategories] = useState<CategoryFromApi[]>([]);
  const [docs, setDocs] = useState<UIDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<{ id: number } | null>(null);
const toggleFavorite = async (doc: UIDocument) => {
  if (user) {
    // użytkownik zalogowany → backend
    try {
      const res = await fetch(`${API_BASE}/documents/${doc.slug}/favorite-toggle/`, {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Nie udało się zmienić ulubionych");
      const data = await res.json();
      setFavorites(prev =>
        data.favorited ? [...prev, doc.id] : prev.filter(id => id !== doc.id)
      );
    } catch (err) {
      console.error(err);
    }
  } else {
    // brak logowania → localStorage
    setFavorites(prev => {
      let updated;
      if (prev.includes(doc.id)) {
        updated = prev.filter(id => id !== doc.id);
      } else {
        updated = [...prev, doc.id];
      }
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  }
};
useEffect(() => {
  if (!user) {
    const stored = localStorage.getItem("favorites");
    setFavorites(stored ? JSON.parse(stored) : []);
  } else {
    fetch(`${API_BASE}/documents/favorites/`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setFavorites(data.map((d: any) => d.id)));
  }
}, [user]);
const [favorites, setFavorites] = useState<number[]>(() => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  }
  return [];
});
useEffect(() => {
  const checkUser = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/user/`, { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  };
  checkUser();
}, []);
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
        
      try {
        if (!category) {
          
          const res = await fetch(`${API_BASE}/api/documents/categories/`);

          if (!res.ok) throw new Error("Nie udało się pobrać kategorii.");
          const data: CategoryFromApi[] = await res.json();
          setCategories(data);
          setDocs([]);
        } else {
      
          const res = await fetch(
            `${API_BASE}/api/documents/all/?category=${encodeURIComponent(
              category
            )}`
          );

          if (!res.ok) throw new Error("Nie udało się pobrać dokumentów.");
          const data: DocumentFromApi[] = await res.json();

          const mapped: UIDocument[] = data.map((d) => {
            const tags: string[] = [];

            if (d.is_new) tags.push("Nowe");
            if (d.is_updated) tags.push("Zaktualizowano");
            if (d.status) {
              if (d.status.toLowerCase().includes("archiw")) tags.push("Archiwalne");
              else tags.push("Aktualne");
            }

            return {
              id: d.id,
              slug: d.slug,
              title: d.title,
              description: d.short_description || "",
              tags,
              source: d.source || "",
              version: d.version || "",
              date: d.effective_date || "",
              regulation: d.number || "",
            };
          });

          setDocs(mapped);
          setCategories([]);
        }
      } catch (err: any) {
        setError(err.message ?? "Wystąpił błąd.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [category]);

  const handleCategoryClick = (slug: string) => {
    router.push(`/dokumenty?category=${slug}`);
  };

  const handleBackFromDocuments = () => {
    router.push("/dokumenty"); // powrót do listy kategorii
  };

  const handleDocumentSelect = (slug: string) => {
    router.push(`/dokumenty/${slug}`);
  };

  if (loading) {
    return (
      <div className="p-8">
        <p>Ładowanie...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <p className="text-red-600 text-sm">{error}</p>
      </div>
    );
  }
  if (!category) {
    return (
      <div className="p-8">
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className="bg-white rounded-lg border border-[#F4F4F6] p-6 text-left hover:shadow-md transition-all"
            >
              <h2 className="text-[#0C2D48] font-semibold mb-2">{cat.name}</h2>
              <p className="text-sm text-[#2E2E35] opacity-70">
                {cat.description || " "}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }


  return (
    <div className="p-8">
      <div className="flex gap-6">
       
     
        <div className="flex-1">
     
          <button
            onClick={handleBackFromDocuments}
            className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Powrót do kategorii</span>
          </button>

    
          <div className="mb-6">
            <h2 className="text-[#0C2D48] mb-2">
              {categoryTitles[category] || "Kategoria"}
            </h2>
            <p className="text-[#2E2E35] opacity-70">
              Znaleziono {docs.length} dokumentów
            </p>
          </div>

          
          <div className="space-y-4">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-lg border border-[#F4F4F6] p-6 hover:shadow-md transition-all"
              >
             
                <div className="mb-3">
                  <button
                    onClick={() => handleDocumentSelect(doc.slug)}
                    className="text-[#0C2D48] hover:underline mb-2"
                  >
                    <h3>{doc.title}</h3>
                  </button>
                  <p className="text-[#2E2E35] opacity-70 text-sm">
                    {doc.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {doc.tags.map((tag, index) => {
                    const isNew = tag === "Nowe";
                    const isArchive = tag === "Archiwalne";
                    const isUpdated = tag === "Zaktualizowano";

                    return (
                      <span
                        key={index}
                        className={`px-2 py-1 rounded text-sm ${
                          isNew
                            ? "bg-green-100 text-green-800"
                            : isArchive
                            ? "bg-gray-100 text-gray-600"
                            : isUpdated
                            ? "bg-blue-100 text-blue-800"
                            : "bg-[#F4F4F6] text-[#2E2E35]"
                        }`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
                <div className="flex items-center gap-4 mb-4 text-sm text-[#2E2E35] opacity-60">
                  <span>Źródło: {doc.source || "-"}</span>
                  <span>•</span>
                  <span>Wersja: {doc.version || "-"}</span>
                  <span>•</span>
                  <span>Data: {doc.date || "-"}</span>
                  <span>•</span>
                  <span>Nr: {doc.regulation || "-"}</span>
                </div>
                <div className="mt-2">
                  <button
                    onClick={() => toggleFavorite(doc)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-[#F4F4F6] rounded-lg transition-colors text-[#2E2E35]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill={favorites.includes(doc.id) ? "#FACC15" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-star w-4 h-4"
                      aria-hidden="true"
                    >
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                    </svg>
                    <span>Ulubione</span>
                  </button>
                </div>
              </div>
              
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
