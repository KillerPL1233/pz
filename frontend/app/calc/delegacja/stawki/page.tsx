"use client"

import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

interface DelegationTypeEntity {
  id: number
  name: string
  daily_allowance: number
  accommodation_allowance: number
  active: boolean
}

interface TransportRateEntity {
  id: number
  name: string
  rate_per_km: number
  active: boolean
}

interface TypeDraft {
  id?: number
  name: string
  daily_allowance: string
  accommodation_allowance: string
  active: boolean
}

interface RateDraft {
  id?: number
  name: string
  rate_per_km: string
  active: boolean
}

const decimalFromInput = (value: string) => {
  if (!value) {
    return 0
  }
  const normalized = value.replace(',', '.').trim()
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

const errorMessage = (err: unknown) => {
  if (axios.isAxiosError(err)) {
    const detail = err.response?.data?.detail
    if (typeof detail === 'string') {
      return detail
    }
    if (typeof err.message === 'string') {
      return err.message
    }
  }
  if (err instanceof Error) {
    return err.message
  }
  return 'Nieznany błąd'
}

const createEmptyType = (): TypeDraft => ({
  name: '',
  daily_allowance: '',
  accommodation_allowance: '',
  active: true,
})

const createEmptyRate = (): RateDraft => ({
  name: '',
  rate_per_km: '',
  active: true,
})

export default function DelegationRatesPage() {
  const router = useRouter()
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
  const [types, setTypes] = useState<DelegationTypeEntity[]>([])
  const [rates, setRates] = useState<TransportRateEntity[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [editingType, setEditingType] = useState<TypeDraft | null>(null)
  const [editingRate, setEditingRate] = useState<RateDraft | null>(null)
  const [newType, setNewType] = useState<TypeDraft>(createEmptyType)
  const [newRate, setNewRate] = useState<RateDraft>(createEmptyRate)
  const [busyAction, setBusyAction] = useState<string | null>(null)

  const refreshData = useCallback(() => {
    setLoading(true)
    setError(null)
    Promise.all([
      axios.get<DelegationTypeEntity[]>(`${API}/delegations/types/`),
      axios.get<TransportRateEntity[]>(`${API}/delegations/transport-rates/`),
    ])
      .then(([typesRes, ratesRes]) => {
        setTypes(typesRes.data)
        setRates(ratesRes.data)
      })
      .catch(err => setError(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [API])

  useEffect(() => {
    refreshData()
  }, [refreshData])

  const handleTypeEdit = (type: DelegationTypeEntity) => {
    setEditingType({
      id: type.id,
      name: type.name,
      daily_allowance: String(type.daily_allowance),
      accommodation_allowance: String(type.accommodation_allowance),
      active: type.active,
    })
    setMessage(null)
    setError(null)
  }

  const handleRateEdit = (rate: TransportRateEntity) => {
    setEditingRate({
      id: rate.id,
      name: rate.name,
      rate_per_km: String(rate.rate_per_km),
      active: rate.active,
    })
    setMessage(null)
    setError(null)
  }

  const saveType = async () => {
    if (!editingType?.id) {
      return
    }
    setBusyAction('type')
    setError(null)
    try {
      await axios.patch(`${API}/delegations/types/${editingType.id}/`, {
        name: editingType.name.trim(),
        daily_allowance: decimalFromInput(editingType.daily_allowance),
        accommodation_allowance: decimalFromInput(editingType.accommodation_allowance),
        active: editingType.active,
      })
      setMessage('Zapisano stawkę delegacji')
      setEditingType(null)
      refreshData()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusyAction(null)
    }
  }

  const saveRate = async () => {
    if (!editingRate?.id) {
      return
    }
    setBusyAction('rate')
    setError(null)
    try {
      await axios.patch(`${API}/delegations/transport-rates/${editingRate.id}/`, {
        name: editingRate.name.trim(),
        rate_per_km: decimalFromInput(editingRate.rate_per_km),
        active: editingRate.active,
      })
      setMessage('Zapisano stawkę transportu')
      setEditingRate(null)
      refreshData()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusyAction(null)
    }
  }

  const createType = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusyAction('new-type')
    setError(null)
    try {
      await axios.post(`${API}/delegations/types/`, {
        name: newType.name.trim(),
        daily_allowance: decimalFromInput(newType.daily_allowance),
        accommodation_allowance: decimalFromInput(newType.accommodation_allowance),
        active: newType.active,
      })
      setMessage('Dodano nową stawkę delegacji')
      setNewType(createEmptyType())
      refreshData()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusyAction(null)
    }
  }

  const createRate = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusyAction('new-rate')
    setError(null)
    try {
      await axios.post(`${API}/delegations/transport-rates/`, {
        name: newRate.name.trim(),
        rate_per_km: decimalFromInput(newRate.rate_per_km),
        active: newRate.active,
      })
      setMessage('Dodano nową stawkę transportu')
      setNewRate(createEmptyRate())
      refreshData()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusyAction(null)
    }
  }

  const editingTypeId = editingType?.id
  const editingRateId = editingRate?.id

  return (
    <div className="p-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Powrót</span>
      </button>

      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0C2D48] mb-2">Stawki delegacji</h1>
          <p className="text-[#2E2E35] opacity-70">
            Zarządzaj wartościami diet dziennych, noclegowych i stawkami za kilometr tak, aby kalkulator był zgodny z aktualnymi przepisami.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded">
            {message}
          </div>
        )}

        <section className="bg-white border border-[#F4F4F6] rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#0C2D48]">Typy delegacji</h2>
            <button
              onClick={refreshData}
              className="text-sm text-blue-600 hover:underline"
              disabled={loading}
            >
              Odśwież
            </button>
          </div>

          {loading && types.length === 0 ? (
            <p className="text-sm text-[#2E2E35] opacity-70">Ładowanie stawek...</p>
          ) : (
            <div className="space-y-4">
              {types.map(type => (
                <div key={type.id} className="border border-[#F4F4F6] rounded-lg p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-[#0C2D48]">{type.name}</p>
                      <p className="text-sm text-[#2E2E35] opacity-70">
                        Dzienna: {type.daily_allowance} PLN · Noclegowa: {type.accommodation_allowance} PLN · Status: {type.active ? 'aktywna' : 'wyłączona'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleTypeEdit(type)}
                        className="px-3 py-1 text-sm border border-[#F4F4F6] rounded hover:bg-[#F4F4F6]"
                        disabled={Boolean(editingRateId) || busyAction !== null}
                      >
                        Edytuj
                      </button>
                    </div>
                  </div>

                  {editingTypeId === type.id && editingType && (
                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      <input
                        value={editingType.name}
                        onChange={e => setEditingType({ ...editingType, name: e.target.value })}
                        className="border rounded px-3 py-2"
                        placeholder="Nazwa"
                      />
                      <input
                        value={editingType.daily_allowance}
                        onChange={e => setEditingType({ ...editingType, daily_allowance: e.target.value })}
                        className="border rounded px-3 py-2"
                        placeholder="Dieta dzienna"
                      />
                      <input
                        value={editingType.accommodation_allowance}
                        onChange={e => setEditingType({ ...editingType, accommodation_allowance: e.target.value })}
                        className="border rounded px-3 py-2"
                        placeholder="Dieta noclegowa"
                      />
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={editingType.active}
                          onChange={e => setEditingType({ ...editingType, active: e.target.checked })}
                        />
                        Aktywna
                      </label>
                      <div className="flex gap-2 md:col-span-2">
                        <button
                          onClick={saveType}
                          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                          disabled={busyAction !== null}
                        >
                          Zapisz
                        </button>
                        <button
                          onClick={() => setEditingType(null)}
                          className="px-4 py-2 rounded border border-[#F4F4F6]"
                          disabled={busyAction !== null}
                        >
                          Anuluj
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={createType} className="mt-6 grid gap-3 md:grid-cols-2">
            <input
              value={newType.name}
              onChange={e => setNewType({ ...newType, name: e.target.value })}
              className="border rounded px-3 py-2"
              placeholder="Nazwa nowego typu"
              required
            />
            <input
              value={newType.daily_allowance}
              onChange={e => setNewType({ ...newType, daily_allowance: e.target.value })}
              className="border rounded px-3 py-2"
              placeholder="Dieta dzienna"
              required
            />
            <input
              value={newType.accommodation_allowance}
              onChange={e => setNewType({ ...newType, accommodation_allowance: e.target.value })}
              className="border rounded px-3 py-2"
              placeholder="Dieta noclegowa"
              required
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={newType.active}
                onChange={e => setNewType({ ...newType, active: e.target.checked })}
              />
              Aktywna
            </label>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50 md:col-span-2"
              disabled={busyAction !== null}
            >
              Dodaj typ delegacji
            </button>
          </form>
        </section>

        <section className="bg-white border border-[#F4F4F6] rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#0C2D48]">Stawki transportu</h2>
            <button
              onClick={refreshData}
              className="text-sm text-blue-600 hover:underline"
              disabled={loading}
            >
              Odśwież
            </button>
          </div>

          {loading && rates.length === 0 ? (
            <p className="text-sm text-[#2E2E35] opacity-70">Ładowanie stawek...</p>
          ) : (
            <div className="space-y-4">
              {rates.map(rate => (
                <div key={rate.id} className="border border-[#F4F4F6] rounded-lg p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-[#0C2D48]">{rate.name}</p>
                      <p className="text-sm text-[#2E2E35] opacity-70">
                        Stawka: {rate.rate_per_km} PLN/km · Status: {rate.active ? 'aktywna' : 'wyłączona'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRateEdit(rate)}
                      className="px-3 py-1 text-sm border border-[#F4F4F6] rounded hover:bg-[#F4F4F6]"
                      disabled={Boolean(editingTypeId) || busyAction !== null}
                    >
                      Edytuj
                    </button>
                  </div>

                  {editingRateId === rate.id && editingRate && (
                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      <input
                        value={editingRate.name}
                        onChange={e => setEditingRate({ ...editingRate, name: e.target.value })}
                        className="border rounded px-3 py-2"
                        placeholder="Nazwa"
                      />
                      <input
                        value={editingRate.rate_per_km}
                        onChange={e => setEditingRate({ ...editingRate, rate_per_km: e.target.value })}
                        className="border rounded px-3 py-2"
                        placeholder="Stawka za km"
                      />
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={editingRate.active}
                          onChange={e => setEditingRate({ ...editingRate, active: e.target.checked })}
                        />
                        Aktywna
                      </label>
                      <div className="flex gap-2 md:col-span-2">
                        <button
                          onClick={saveRate}
                          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                          disabled={busyAction !== null}
                        >
                          Zapisz
                        </button>
                        <button
                          onClick={() => setEditingRate(null)}
                          className="px-4 py-2 rounded border border-[#F4F4F6]"
                          disabled={busyAction !== null}
                        >
                          Anuluj
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={createRate} className="mt-6 grid gap-3 md:grid-cols-2">
            <input
              value={newRate.name}
              onChange={e => setNewRate({ ...newRate, name: e.target.value })}
              className="border rounded px-3 py-2"
              placeholder="Nazwa środka transportu"
              required
            />
            <input
              value={newRate.rate_per_km}
              onChange={e => setNewRate({ ...newRate, rate_per_km: e.target.value })}
              className="border rounded px-3 py-2"
              placeholder="Stawka za km"
              required
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={newRate.active}
                onChange={e => setNewRate({ ...newRate, active: e.target.checked })}
              />
              Aktywna
            </label>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50 md:col-span-2"
              disabled={busyAction !== null}
            >
              Dodaj stawkę transportu
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
