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
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-xl font-semibold mb-4">Escolha a data</h2>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {dates.map((date) => {
          const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
          const dayOfWeek = format(date, 'EEE', { locale: ptBR })
          const dayNumber = format(date, 'd')
          const month = format(date, 'MMM', { locale: ptBR })

          return (
            <Card
              key={date.toISOString()}
              className="cursor-pointer hover:border-primary transition-colors"
              onClick={() => onSelect(date)}
            >
              <CardContent className="p-4 text-center">
                <div className="text-xs text-muted-foreground uppercase mb-1">
                  {dayOfWeek}
                </div>
                <div className="text-2xl font-bold mb-1">{dayNumber}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {month}
                </div>
                {isToday && (
                  <div className="mt-2 text-xs font-semibold text-primary">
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
