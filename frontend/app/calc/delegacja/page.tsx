"use client"

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DelegationForm, { DelegationCalculationResult } from '../../../components/DelegationForm'
import DelegationView from '../../../components/DelegationView'

interface DelegationTypeOption {
  id: number
  name: string
  daily_allowance: number
  accommodation_allowance: number
}

interface TransportRateOption {
  id: number
  name: string
  rate_per_km: number
}

export default function DelegationPage() {
  const router = useRouter()
  const [delegationTypes, setDelegationTypes] = useState<DelegationTypeOption[]>([])
  const [transportRates, setTransportRates] = useState<TransportRateOption[]>([])
  const [result, setResult] = useState<DelegationCalculationResult | null>(null)
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  useEffect(() => {
    axios.get(`${API}/delegations/types/`).then(r => setDelegationTypes(r.data)).catch(() => {})
    axios.get(`${API}/delegations/transport-rates/`).then(r => setTransportRates(r.data)).catch(() => {})
  }, [API])

  return (
    <div className="p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#0C2D48] hover:underline"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Powrót do kalkulatorów</span>
        </button>
        <button
          onClick={() => router.push('/calc/delegacja/stawki')}
          className="bg-white border border-[#F4F4F6] px-4 py-2 rounded-lg text-sm font-medium text-[#0C2D48] hover:bg-[#F4F4F6]"
        >
          Zarządzaj stawkami
        </button>
      </div>

      <div className="container mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold mb-4">Kalkulator delegacji</h1>
        <DelegationForm delegationTypes={delegationTypes} transportRates={transportRates} onResult={setResult} />
        {result && <DelegationView delegation={result} />}
      </div>
    </div>
  )
}
