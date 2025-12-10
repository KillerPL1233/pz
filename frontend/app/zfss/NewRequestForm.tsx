'use client'
import { useState } from 'react'

// Dodaj typ dla propsów, który obejmuje nową funkcję
interface NewRequestFormProps {
  onSubmissionSuccess?: () => void;
}

// Użyj propsów w definicji komponentu
export default function NewRequestForm({ onSubmissionSuccess }: NewRequestFormProps) {
  const [pracownik, setPracownik] = useState('')
  const [kwota, setKwota] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMsg(null)
    setError(null)

    const payload = {
      pracownik,
      typ_swiadczenia: 'dofinansowanie_wypoczynku',
      kwota
    }

    try {
      const res = await fetch('http://127.0.0.1:8000/api/nowy/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || data.detail || 'Błąd serwera')
      } else {
        setMsg(data.detail || 'Wniosek wysłany pomyślnie.')
        setPracownik('')
        setKwota('')
        // Wywołaj funkcję odświeżającą listę w komponencie nadrzędnym
        if (onSubmissionSuccess) {
            onSubmissionSuccess();
        }
      }
    } catch (err) {
      setError('Błąd połączenia z serwerem')
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow-lg mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Złóż wniosek o dofinansowanie wypoczynku</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Imię i nazwisko</label>
          <input
            value={pracownik}
            onChange={e => setPracownik(e.target.value)}
            className="border border-gray-300 p-3 w-full rounded-md focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium text-gray-700">Kwota (zł)</label>
          <input
            value={kwota}
            onChange={e => setKwota(e.target.value)}
            type="number"
            step="0.01"
            className="border border-gray-300 p-3 w-full rounded-md focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <button className="flex-1 px-4 py-2 bg-[#0C2D48] text-white rounded-lg hover:bg-[#0a2438] transition-colors" type="submit">
          Złóż wniosek
        </button>
      </form>
      {msg && <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-md">{msg}</div>}
      {error && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">{error}</div>}
    </div>
  )
}
