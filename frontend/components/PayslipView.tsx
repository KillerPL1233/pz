// frontend/components/PayslipView.tsx
import React from 'react'
import { jsPDF } from 'jspdf'
import Papa from 'papaparse'

interface Payslip {
  id?: number
  created_at?: string
  gross: number
  net: number
  allowances?: Record<string, number>
  deductions?: Record<string, number>
}

interface PayslipViewProps {
  payslip: Payslip
}

const PayslipView: React.FC<PayslipViewProps> = ({ payslip }) => {
  // Funkcja eksportu do PDF
  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(14)
    doc.text('wyPLATA', 10, 12)
    doc.setFontSize(11)
    doc.text(`Identyfikator: ${payslip.id ?? '—'}`, 10, 22)
   const formattedDate = payslip.created_at
  ? new Date(payslip.created_at).toLocaleString('pl-PL', {
      dateStyle: 'short',
      timeStyle: 'short',
    })
  : new Date().toLocaleString('pl-PL', {
      dateStyle: 'short',
      timeStyle: 'short',
    });

doc.text(`Data: ${formattedDate}`, 10, 30);

    doc.text(`Kwota brutto: ${payslip.gross} pln`, 10, 40)
    doc.text(`Kwota netto: ${payslip.net} pln`, 10, 48)

    doc.text('Dodatki:', 10, 58)
    let y = 66
    for (const [k, v] of Object.entries(payslip.allowances ?? {})) {
      doc.text(`${k}: ${v}`, 12, y)
      y += 8
      if (y > 270) { doc.addPage(); y = 20 }
    }

    doc.text('Potracenia:', 10, y + 4)
    y += 12
    for (const [k, v] of Object.entries(payslip.deductions ?? {})) {
      doc.text(`${k}: ${v}`, 12, y)
      y += 8
      if (y > 270) { doc.addPage(); y = 20 }
    }

    doc.save(`wyplata_nr_${payslip.id ?? 'sim'}.pdf`)
  }

  // Funkcja eksportu do CSV
  const exportCSV = () => {
    const rows: { type: string; value: number }[] = [
      { type: 'brutto', value: payslip.gross },
      { type: 'netto', value: payslip.net },
    ]

    for (const [k, v] of Object.entries(payslip.allowances ?? {})) {
      rows.push({ type: `allowance_${k}`, value: v })
    }
    for (const [k, v] of Object.entries(payslip.deductions ?? {})) {
      rows.push({ type: `deduction_${k}`, value: v })
    }

    const csv = Papa.unparse(rows)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `payslip_${payslip.id ?? 'sim'}.csv`
    a.click()
  }

  return (
    <div className="border p-4 rounded mt-4 bg-white shadow-sm text-black">
      <h2 className="text-xl font-semibold mb-2">Wynik</h2>
      <p><strong>Brutto:</strong> {payslip.gross}</p>
      <p><strong>Netto:</strong> {payslip.net}</p>

      <h3 className="mt-3 font-medium text-black">Dodatki</h3>
      <ul className="list-disc ml-6 text-black">
        {Object.entries(payslip.allowances ?? {}).map(([k, v]) => (
          <li key={k}>{k}: {v}</li>
        ))}
      </ul>

      <h3 className="mt-3 font-medium text-black">Potrącenia</h3>
      <ul className="list-disc ml-6 text-black">
        {Object.entries(payslip.deductions ?? {}).map(([k, v]) => (
          <li key={k}>{k}: {v}</li>
        ))}
      </ul>

      <h2><strong>Suma netto:</strong> {payslip.net}</h2>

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

export default PayslipView
