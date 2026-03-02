'use client'

import { Barbershop } from '@/types/database'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { addDays, startOfToday, format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Card, CardContent } from '@/components/ui/card'

interface DateSelectionProps {
  barbershop: Barbershop
  onSelect: (date: Date) => void
  onBack: () => void
}

export function DateSelection({ barbershop, onSelect, onBack }: DateSelectionProps) {
  const today = startOfToday()
  const dates = Array.from({ length: 30 }, (_, i) => addDays(today, i))

  return (
    <div>
      <Button variant="ghost" onClick={onBack} className="mb-4 text-black hover:bg-amber-100">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-2xl font-bold mb-4 text-black">Escolha a data</h2>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {dates.map((date) => {
          const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
          const dayOfWeek = format(date, 'EEE', { locale: ptBR })
          const dayNumber = format(date, 'd')
          const month = format(date, 'MMM', { locale: ptBR })

          return (
            <Card
              key={date.toISOString()}
              className={`cursor-pointer border-2 transition-all ${
                isToday
                  ? 'border-amber-500 bg-amber-50 shadow-md'
                  : 'border-gray-200 hover:border-amber-500 hover:bg-amber-50'
              }`}
              onClick={() => onSelect(date)}
            >
              <CardContent className="p-4 text-center">
                <div className="text-xs text-gray-600 uppercase mb-1 font-semibold">
                  {dayOfWeek}
                </div>
                <div className="text-2xl font-bold text-black mb-1">{dayNumber}</div>
                <div className="text-xs text-gray-600 capitalize">
                  {month}
                </div>
                {isToday && (
                  <div className="mt-2 text-xs font-bold text-amber-600 bg-amber-100 rounded px-2 py-1">
                    Hoje
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
