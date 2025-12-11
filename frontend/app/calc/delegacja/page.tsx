"use client"

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import DelegationForm from '../../../components/DelegationForm'
import DelegationView from '../../../components/DelegationView'

export default function DelegationPage() {
  const router = useRouter()
  const [delegationTypes, setDelegationTypes] = useState<any[]>([])
  const [transportRates, setTransportRates] = useState<any[]>([])
  const [result, setResult] = useState<any | null>(null)
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  useEffect(() => {
    axios.get(`${API}/delegations/types/`).then(r => setDelegationTypes(r.data)).catch(()=>{})
    axios.get(`${API}/delegations/transport-rates/`).then(r => setTransportRates(r.data)).catch(()=>{})
  }, [])

  return (
    <div className="p-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#0C2D48] hover:underline mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Powrót do kalkulatorów</span>
      </button>

      <div className="container mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold mb-4">Kalkulator delegacji</h1>
        <DelegationForm delegationTypes={delegationTypes} transportRates={transportRates} onResult={setResult} />
        {result && <DelegationView delegation={result} />}
      </div>
    </div>
  )
}
