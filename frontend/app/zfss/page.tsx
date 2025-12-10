'use client'
import { useEffect, useState } from "react"
import NewRequestForm from "./NewRequestForm"

interface Wniosek {
  id: number
  pracownik: string
  typ_swiadczenia: string
  kwota: string
  data_utworzenia: string
  data_decyzji: string | null
  status: string
}

// Funkcja pomocnicza do formatowania daty na czytelniejszy format (np. 15 Listopada 2024)
const formatujDate = (dataString: string | null) => {
    if (!dataString) return '-';
    try {
        // Data z API jest często w formacie ISO: "2025-11-10T12:00:00Z"
        const data = new Date(dataString);
        // Opcje formatowania dla języka polskiego
        const opcje: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
        return data.toLocaleDateString('pl-PL', opcje);
    } catch {
        return dataString.split('T')[0]; // fallback do formatu RRRR-MM-DD
    }
}

export default function ZfssPage() {
  const [wnioski, setWnioski] = useState<Wniosek[]>([])
  // Dodaj funkcję odświeżającą listę wniosków po złożeniu nowego
  const refreshWnioski = () => {
    fetch('http://127.0.0.1:8000/api/wnioski/')
      .then(res => res.json())
      .then(data => setWnioski(data))
      .catch(err => console.error("Błąd podczas pobierania wniosków:", err));
  }

  useEffect(() => {
    refreshWnioski();
  }, [])


  const getStatusClasses = (status: string) => {
  switch (status.toLowerCase()) {
    case 'oczekuje':
      return 'bg-yellow-400 text-gray-800';
    case 'zaakceptowany':
      return 'bg-green-500 text-white';
    case 'odrzucony':
      return 'bg-red-500 text-white';
    case 'złożony':
      return 'bg-blue-500 text-white';
    default:
      return 'bg-gray-400 text-white';
  }
}

  return (
    <main className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Panel Wniosków ZFŚS</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Lewa kolumna: Formularz */}
          <div className="md:col-span-1">
            {/* Przekaż refreshWnioski jako prop do formularza, aby odświeżył listę po sukcesie */}
            <NewRequestForm />

             <button
                onClick={() => window.open('http://127.0.0.1:8000/api/export/', '_blank')}
                className="flex-1 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors"
              >
                Eksportuj do CSV
              </button>
          </div>


          {/* Prawa kolumna: Lista Wniosków (widok kart) */}
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Lista złożonych wniosków</h2>
              
              <div className="space-y-4">
                {wnioski.length > 0 ? (
                  wnioski.map((w) => (
                    <div 
                      key={w.id} 
                      // Możesz dodać onClick, jeśli karty mają być klikalne (przejście do detali)
                      className="app-card bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition duration-150 flex justify-between items-center cursor-pointer"
                    >
                      <div className="app-details">
                        <p className="font-bold text-gray-800">
                            {w.pracownik} 
                            <span className="text-sm font-normal text-gray-500 ml-2">({w.typ_swiadczenia})</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Kwota: {w.kwota} zł | Złożono: {formatujDate(w.data_utworzenia)}
                        </p>
                        {w.status.toLowerCase() !== 'oczekujacy' && (
                           <p className="text-xs text-gray-500 mt-1">Decyzja: {formatujDate(w.data_decyzji)}</p>
                        )}
                      </div>
                      <span className={`status-badge px-4 py-1 rounded-full text-xs font-semibold uppercase ${getStatusClasses(w.status)}`}>
                        {w.status}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic">Brak złożonych wniosków.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
