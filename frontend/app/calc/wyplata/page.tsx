"use client"

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import SalaryForm from '../../../components/SalaryForm'
import PayslipView from '../../../components/PayslipView'

export default function SalaryPage() {
  const router = useRouter()
  const [allowances, setAllowances] = useState<any[]>([])
  const [deductions, setDeductions] = useState<any[]>([])
  const [result, setResult] = useState<any | null>(null)
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  useEffect(() => {
    axios.get(`${API}/payroll/allowances/`).then(r => setAllowances(r.data)).catch(()=>{})
    axios.get(`${API}/payroll/deductions/`).then(r => setDeductions(r.data)).catch(()=>{})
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
        <h1 className="text-2xl font-bold mb-4">Kalkulator wypłaty</h1>
        <SalaryForm allowances={allowances} deductions={deductions} onResult={setResult} />
        {result && <PayslipView payslip={result} />}
      </div>
    </div>
  )
}
