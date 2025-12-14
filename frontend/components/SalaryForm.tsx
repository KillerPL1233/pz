"use client"

import React, { useState, useEffect } from 'react'
import axios from 'axios'

interface Allowance {
  id: number | string
  name: string
  is_percent: boolean
  value: number | string
}

interface Deduction {
  id: number | string
  name: string
  is_percent: boolean
  value: number | string
}

interface Props {
  allowances: Allowance[]
  deductions: Deduction[]
  onResult: (r: any) => void
}

export default function SalaryForm({ allowances, deductions, onResult }: Props) {
  const [base, setBase] = useState<string>('')
  const [checkedAllowances, setCheckedAllowances] = useState<Record<string, boolean>>({})
  const [checkedDeductions, setCheckedDeductions] = useState<Record<string, boolean>>({})
  const [netAmount, setNetAmount] = useState<number>(0)

   // Overtime (nadgodziny) — stany i flagi
  const [overtimeHours, setOvertimeHours] = useState<number | ''>('')
  const [overtimeRateId, setOvertimeRateId] = useState<number | ''>('')
  const [overtimeRates, setOvertimeRates] = useState<Array<{ id: number; name: string }>>([])
  const [overtimeValue, setOvertimeValue] = useState<number | null>(null)

  const [isCalculating, setIsCalculating] = useState<boolean>(false)
  const [isSubmittingOvertime, setIsSubmittingOvertime] = useState<boolean>(false)

  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/payroll'

  const parseBase = () => {
    const cleaned = String(base).replace(',', '.').trim()
    const n = Number(cleaned)
    return Number.isFinite(n) ? n : 0
  }

  function toggleAllowance(id: number | string) {
    const key = String(id)
    setCheckedAllowances(prev => ({ ...prev, [key]: !prev[key] }))
  }

  function toggleDeduction(id: number | string) {
    const key = String(id)
    setCheckedDeductions(prev => ({ ...prev, [key]: !prev[key] }))
  }

  // Automatyczne przeliczanie netto na bieżąco
  useEffect(() => {
    const baseNum = parseBase()
    const taxRate = 0.12
    const tax = baseNum * taxRate

    let totalAllowances = 0
    allowances.forEach(a => {
      if (checkedAllowances[String(a.id)]) {
        const val = Number(a.value)
        totalAllowances += a.is_percent ? (baseNum * val / 100) : val
      }
    })

    let totalDeductions = 0
    deductions.forEach(d => {
      if (checkedDeductions[String(d.id)]) {
        const val = Number(d.value)
        totalDeductions += d.is_percent ? (baseNum * val / 100) : val
      }
    })

    const net = baseNum - tax + totalAllowances - totalDeductions
    setNetAmount(Number(net.toFixed(2)))
  }, [base, checkedAllowances, checkedDeductions, allowances, deductions])

  useEffect(() => {
    axios.get(`${API}/overtimerates/`)
      .then(res => {
        if (Array.isArray(res.data)) {
          setOvertimeRates(res.data)
        }
      })
      .catch(err => {
        console.error('Błąd pobierania stawek nadgodzin', err)
      })
  }, [])

    // Funkcja: oblicz wartość nadgodzin przez backend
  const calculateOvertime = async () => {
    // walidacja
    if (!overtimeHours || overtimeHours === '' || !overtimeRateId) {
      setOvertimeValue(null)
      return
    }

    try {
      setIsCalculating(true)
      const res = await axios.post(`${API}/calculate/`, {
        hours: Number(overtimeHours),
        rate_id: Number(overtimeRateId),
      })
      if (res && res.data && typeof res.data.value !== 'undefined') {
        setOvertimeValue(res.data.value)
      } else {
        setOvertimeValue(null)
      }
    } catch (err) {
      console.error('Błąd obliczania nadgodzin', err)
      setOvertimeValue(null)
      alert('Nie udało się obliczyć nadgodzin — sprawdź konsolę')
    } finally {
      setIsCalculating(false)
    }
  }


  function handleCalculate(e: React.FormEvent) {
    e.preventDefault()
    const netBase = parseBase()

    const allowancesPayload: Record<string, string> = {}
    const deductionsPayload: Record<string, string> = {}

    for (const a of allowances) {
      const id = String(a.id)
      if (checkedAllowances[id]) {
        const valueNum = Number(a.value)
        allowancesPayload[id] = (a.is_percent ? netBase * (valueNum / 100) : valueNum).toFixed(2)
      }
    }

    for (const d of deductions) {
      const id = String(d.id)
      if (checkedDeductions[id]) {
        const valueNum = Number(d.value)
        deductionsPayload[id] = (d.is_percent ? netBase * (valueNum / 100) : valueNum).toFixed(2)
      }
    }

    const payload = {
      base_salary: netBase,
      allowances: allowancesPayload,
      deductions: deductionsPayload,
    }

        axios
      .post(`${API}/payslips/`, payload)
      .then(async r => {
        // dodajemy netAmount do obiektu przekazywanego do PayslipView
        onResult({
          ...r.data,
          netAmount: netAmount,
        })

        // jeżeli użytkownik podał nadgodziny — utwórz OvertimeRequest (nie blokujemy głównego flow)
        if (overtimeHours && overtimeHours !== '') {
          try {
            setIsSubmittingOvertime(true)
            const overtimePayload = {
              hours: Number(overtimeHours),
              rate_type: overtimeRateId || null,
              notes: '', // możesz dodać pole notes jeśli chcesz
              status: 'pending'
            }
            await axios.post(`${API}/overtimerequests/`, overtimePayload)
            // nie pokazujemy niczego użytkownikowi (możesz dodać powiadomienie)
          } catch (err) {
            console.error('Błąd tworzenia żądania nadgodzin', err)
            // nie przerywamy głównego procesu; opcjonalnie powiadom użytkownika:
            // alert('Utworzono payslip, ale nie udało się zapisać żądania nadgodzin')
          } finally {
            setIsSubmittingOvertime(false)
          }
        }
      })
      .catch(err => {
        console.error(err)
        alert('Błąd przy obliczaniu — sprawdź konsolę')
      })

  }

  return (
    <form onSubmit={handleCalculate} className="mb-6 space-y-4">
      <div>
        <label className="block mb-1">Podstawa brutto (PLN)</label>
        <input
          value={base}
          onChange={e => setBase(e.target.value)}
          className="border p-2 w-40"
          inputMode="decimal"
        />
      </div>

      <div className="mb-2 text-lg font-semibold">
        Szacowane netto: {netAmount.toFixed(2)} zł
      </div>

      <div>
        <h3 className="font-semibold mb-2 color">Dodatki (zaznacz, aby dodać)</h3>
        {allowances.length === 0 && (
          <div className="text-sm text-gray-600 mb-2">Brak zdefiniowanych dodatków</div>
        )}
        {allowances.map(a => {
          const id = String(a.id)
          const checked = !!checkedAllowances[id]
          const valueNum = Number(a.value)
          const netBase = parseBase()
          const computed = a.is_percent ? (netBase * (valueNum / 100)).toFixed(2) : valueNum.toFixed(2)

          return (
            <label key={id} htmlFor={`allow-${id}`} className="flex items-center gap-3 mb-1 cursor-pointer">
              <input
                id={`allow-${id}`}
                type="checkbox"
                checked={checked}
                onChange={() => toggleAllowance(id)}
                className="w-4 h-4"
              />
              <span className="flex-1">
                {a.name} ({a.is_percent ? `${valueNum.toFixed(2)}%` : `${valueNum.toFixed(2)} PLN`})
                {checked && (
                  <span className="ml-4 text-gray-800">
                    {' '} - {' '}kwota : <span className="font-semibold">{computed}</span> zł
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Potrącenia (zaznacz, aby dodać)</h3>
        {deductions.length === 0 && (
          <div className="text-sm text-gray-600 mb-2">Brak zdefiniowanych potrąceń</div>
        )}
        {deductions.map(d => {
          const id = String(d.id)
          const checked = !!checkedDeductions[id]
          const valueNum = Number(d.value)
          const netBase = parseBase()
          const computed = d.is_percent ? (netBase * (valueNum / 100)).toFixed(2) : valueNum.toFixed(2)

          return (
            <label key={id} htmlFor={`ded-${id}`} className="flex items-center gap-3 mb-1 cursor-pointer">
              <input
                id={`ded-${id}`}
                type="checkbox"
                checked={checked}
                onChange={() => toggleDeduction(id)}
                className="w-4 h-4"
              />
              <span className="flex-1">
                {d.name} ({d.is_percent ? `${valueNum.toFixed(2)}%` : `${valueNum.toFixed(2)} PLN`})
                {checked && (
                  <span className="ml-4 text-gray-800">
                    {' '} - {' '}kwota : <span className="font-semibold">{computed}</span> zł
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>

      <div className="mb-4">
        <label className="block mb-1">Nadgodziny (h)</label>
        <input
          type="number"
          step="0.25"
          value={overtimeHours}
          onChange={e => setOvertimeHours(e.target.value ? parseFloat(e.target.value) : '')}
          className="border p-2 rounded w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Typ nadgodzin</label>
        <select
          value={overtimeRateId}
          onChange={e => setOvertimeRateId(e.target.value ? Number(e.target.value) : '')}
          className="border p-2 rounded w-full"
        >
          <option value=''>-- brak --</option>
          {overtimeRates.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={calculateOvertime}
          disabled={isCalculating || !overtimeHours || overtimeHours === '' || !overtimeRateId}
          className="bg-gray-700 text-white px-3 py-1 rounded"
        >
          {isCalculating ? 'Liczenie...' : 'Oblicz nadgodziny'}
        </button>

        {overtimeValue !== null && (
          <div className="text-sm ml-2">
            Wartość nadgodzin: <strong>{overtimeValue} zł</strong>
          </div>
        )}
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Oblicz
      </button>
    </form>
  )
}
