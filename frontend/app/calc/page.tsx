"use client"


import React, { useState, useEffect } from 'react'
import axios from 'axios'
import SalaryForm from  '../../components/SalaryForm'
import PayslipView from '../../components/PayslipView'

export default function Home() {
  const [allowances, setAllowances] = useState<any[]>([])
  const [deductions, setDeductions] = useState<any[]>([])
  const [result, setResult] = useState<any | null>(null)
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  useEffect(() => {
    axios.get(`${API}/payroll/allowances/`).then(r => setAllowances(r.data)).catch(()=>{})
    axios.get(`${API}/payroll/deductions/`).then(r => setDeductions(r.data)).catch(()=>{})
  }, [])

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Kalkulator wypłaty</h1>
      <SalaryForm allowances={allowances} deductions={deductions} onResult={setResult} />
      {result && <PayslipView payslip={result} />}
    </div>
  )
}
