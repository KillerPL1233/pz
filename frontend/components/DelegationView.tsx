"use client"

import React from 'react'
import { jsPDF } from 'jspdf'
import Papa from 'papaparse'

interface DelegationResult {
  id?: number
  created_at?: string
  total_allowance: number
  total_transport: number
  total: number
  breakdown?: Record<string, number | string>
}

interface DelegationViewProps {
  delegation: DelegationResult
}

const DelegationView: React.FC<DelegationViewProps> = ({ delegation }) => {
  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(14)
    doc.text('DELEGACJA', 10, 12)
    doc.setFontSize(11)
    doc.text(`Identyfikator: ${delegation.id ?? '—'}`, 10, 22)
    
    const formattedDate = delegation.created_at
      ? new Date(delegation.created_at).toLocaleString('pl-PL', {
          dateStyle: 'short',
          timeStyle: 'short',
        })
      : new Date().toLocaleString('pl-PL', {
          dateStyle: 'short',
          timeStyle: 'short',
        })

    doc.text(`Data: ${formattedDate}`, 10, 30)
    doc.text(`Diety: ${delegation.total_allowance} PLN`, 10, 40)
    doc.text(`Transport: ${delegation.total_transport} PLN`, 10, 48)
    doc.text(`Razem: ${delegation.total} PLN`, 10, 56)

    if (delegation.breakdown) {
      doc.text('Szczegóły:', 10, 66)
      let y = 74
      for (const [k, v] of Object.entries(delegation.breakdown)) {
        doc.text(`${k}: ${v}`, 12, y)
        y += 8
        if (y > 270) { doc.addPage(); y = 20 }
      }
    }

    doc.save(`delegacja_nr_${delegation.id ?? 'sim'}.pdf`)
  }

  const exportCSV = () => {
    const rows: { type: string; value: number }[] = [
      { type: 'total_allowance', value: delegation.total_allowance },
      { type: 'total_transport', value: delegation.total_transport },
      { type: 'total', value: delegation.total },
    ]

    if (delegation.breakdown) {
      for (const [k, v] of Object.entries(delegation.breakdown)) {
        rows.push({ type: k, value: typeof v === 'number' ? v : parseFloat(v) })
      }
    }

    const csv = Papa.unparse(rows)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `delegacja_${delegation.id ?? 'sim'}.csv`
    a.click()
  }

  return (
    <div className="border p-4 rounded mt-4 bg-white shadow-sm text-black">
      <h2 className="text-xl font-semibold mb-2">Wynik delegacji</h2>
      <p><strong>Diety:</strong> {delegation.total_allowance} PLN</p>
      <p><strong>Transport:</strong> {delegation.total_transport} PLN</p>
      <p className="text-lg font-bold mt-3"><strong>Razem:</strong> {delegation.total} PLN</p>

      {delegation.breakdown && (
        <div className="mt-3">
          <h3 className="font-medium text-black mb-2">Szczegóły</h3>
          <ul className="list-disc ml-6 text-black text-sm">
            {Object.entries(delegation.breakdown).map(([k, v]) => (
              <li key={k}>{k}: {typeof v === 'number' ? v.toFixed(2) : v}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button
          onClick={exportPDF}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
        >
          Eksportuj PDF
        </button>
        <button
          onClick={exportCSV}
          className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition"
        >
          Eksportuj CSV
        </button>
      </div>
    </div>
  )
}

export default DelegationView
