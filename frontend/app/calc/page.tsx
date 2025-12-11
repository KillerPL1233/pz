"use client"

import { useRouter } from "next/navigation"
import { Calculator, MapPin } from "lucide-react"

export default function CalcPage() {
  const router = useRouter()

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Kalkulatory</h1>
        <p className="text-gray-600 mb-8">Wybierz kalkulator, który chcesz użyć</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => router.push("/calc/wyplata")}
            className="bg-white rounded-lg border border-[#F4F4F6] p-8 text-left hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-[#0C2D48] mb-2">Kalkulator wypłaty</h2>
                <p className="text-sm text-[#2E2E35] opacity-70">
                  Oblicz swoją wypłatę z dodatkami i potrąceniami
                </p>
              </div>
              <Calculator className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs text-[#2E2E35] opacity-50">
              Wskaż podstawę brutto, wybierz dodatki i potrącenia
            </div>
          </button>

          <button
            onClick={() => router.push("/calc/delegacja")}
            className="bg-white rounded-lg border border-[#F4F4F6] p-8 text-left hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-[#0C2D48] mb-2">Kalkulator delegacji</h2>
                <p className="text-sm text-[#2E2E35] opacity-70">
                  Wylicz diety i zwrot za podróż służbową
                </p>
              </div>
              <MapPin className="w-8 h-8 text-green-600 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs text-[#2E2E35] opacity-50">
              Podaj dni delegacji, typ i dystans podróży
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
