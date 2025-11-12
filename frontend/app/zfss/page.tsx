'use client'
import { useEffect,useState } from "react" 

interface Wniosek {
    id: number
    pracownik: string
    typ_swiadczenia: string
    kwota: string
    data_zlozenia: string
    data_decyzji: string | null
    status: string
}

export default function ZfssPage() {
  const [wnioski, setWnioski] = useState<Wniosek[]>([])

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/wnioski/')
      .then(res => res.json())
      .then(data => setWnioski(data))
  }, [])

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Rejestr wniosków ZFŚS</h1>

      <table className="border w-full text-left">
        <thead className="bg-white-100">
          <tr>
            <th className="p-2 border">Pracownik</th>
            <th className="p-2 border">Typ świadczenia</th>
            <th className="p-2 border">Kwota</th>
            <th className="p-2 border">Data decyzji</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {wnioski.map((w) => (
            <tr key={w.id}>
              <td className="p-2 border">{w.pracownik}</td>
              <td className="p-2 border">{w.typ_swiadczenia}</td>
              <td className="p-2 border">{w.kwota} zł</td>
              <td className="p-2 border">{w.data_decyzji || '-'}</td>
              <td className="p-2 border">{w.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() => window.open('http://127.0.0.1:8000/api/export/', '_blank')}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Eksportuj do CSV
      </button>
    </main>
  )
}