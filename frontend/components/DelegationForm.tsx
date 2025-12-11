"use client"

import React, { useMemo, useState } from 'react'
import axios from 'axios'

interface DelegationType {
  id: number
  name: string
  daily_allowance: number | string
  accommodation_allowance: number | string
}

interface TransportRate {
  id: number
  name: string
  rate_per_km: number | string
}

export interface DelegationCalculationResult {
  id?: number
  created_at?: string
  total_allowance: number
  total_transport: number
  total: number
  breakdown?: Record<string, number | string>
  notes?: string
  totalEstimate?: number
}

interface Props {
  delegationTypes: DelegationType[]
  transportRates: TransportRate[]
  onResult: (r: DelegationCalculationResult) => void
  onError?: (err: string) => void
}

const normalizeNumberInput = (value: string, allowDecimal = false) => {
  const raw = value ?? ''
  const normalized = allowDecimal ? raw.replace(',', '.').trim() : raw.trim()
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

const parseMoney = (value: number | string | null | undefined) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }
  if (value === null || value === undefined) {
    return 0
  }
  const cleaned = String(value).replace(',', '.').trim()
  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : 0
}

export default function DelegationForm({ delegationTypes, transportRates, onResult, onError }: Props) {
  const [daysCount, setDaysCount] = useState<string>('')
  const [selectedType, setSelectedType] = useState<string>('')
  const [distanceKm, setDistanceKm] = useState<string>('')
  const [selectedTransport, setSelectedTransport] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
  const API = `${API_BASE}/delegations`

  const totalEstimate = useMemo(() => {
    const days = normalizeNumberInput(daysCount)
    const distance = normalizeNumberInput(distanceKm, true)

    let allowanceTotal = 0
    if (selectedType) {
      const type = delegationTypes.find(t => String(t.id) === selectedType)
      if (type) {
        const daily = parseMoney(type.daily_allowance)
        const accommodation = parseMoney(type.accommodation_allowance)
        allowanceTotal = (daily + accommodation) * days
      }
    }

    let transportTotal = 0
    if (selectedTransport) {
      const transport = transportRates.find(t => String(t.id) === selectedTransport)
      if (transport) {
        const rate = parseMoney(transport.rate_per_km)
        transportTotal = rate * distance
      }
    }

    const combined = allowanceTotal + transportTotal
    return Number.isFinite(combined) ? Number(combined.toFixed(2)) : 0
  }, [daysCount, distanceKm, selectedType, selectedTransport, delegationTypes, transportRates])

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const payload = {
      delegation_type: selectedType ? Number(selectedType) : null,
      days_count: normalizeNumberInput(daysCount),
      transport_type: selectedTransport ? Number(selectedTransport) : null,
      distance_km: normalizeNumberInput(distanceKm, true),
    }

    axios
      .post(`${API}/`, payload)
      .then(r => {
        setLoading(false)
        onResult({
          ...r.data,
          totalEstimate: totalEstimate,
        })
      })
      .catch(err => {
        setLoading(false)
        const errorMsg = err.response?.data?.detail || err.message || 'Błąd przy obliczaniu delegacji'
        setError(errorMsg)
        if (onError) onError(errorMsg)
        console.error(err)
      })
  }

  return (
    <form onSubmit={handleCalculate} className="mb-6 space-y-4">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1">Typ delegacji</label>
          <select
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
            className="border p-2 w-full rounded"
          >
            <option value="">-- wybierz --</option>
            {delegationTypes.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} (dieta: {t.daily_allowance} PLN/dzień)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Liczba dni delegacji</label>
          <input
            type="number"
            value={daysCount}
            onChange={e => setDaysCount(e.target.value)}
            className="border p-2 w-full rounded"
            inputMode="numeric"
            min="0"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1">Typ transportu</label>
          <select
            value={selectedTransport}
            onChange={e => setSelectedTransport(e.target.value)}
            className="border p-2 w-full rounded"
          >
            <option value="">-- wybierz --</option>
            {transportRates.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.rate_per_km} PLN/km)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Dystans (km)</label>
          <input
            value={distanceKm}
            onChange={e => setDistanceKm(e.target.value)}
            className="border p-2 w-full rounded"
            inputMode="decimal"
          />
        </div>
      </div>

      <div className="mb-2 text-lg font-semibold">
        Szacowana suma: {Number.isFinite(totalEstimate) ? totalEstimate.toFixed(2) : '0.00'} zł
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Obliczam...' : 'Oblicz delegację'}
      </button>
    </form>
  )
}
