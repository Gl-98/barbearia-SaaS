'use client'

import { Barbershop, Barber, Service } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'
import { pt } from 'date-fns/locale'
import { getAvailableTimeSlots } from '@/lib/date-utils'

interface TimeSelectionProps {
  barbershop: Barbershop
  service: Service
  barber: Barber | 'any' | null
  date: Date
  onSelect: (time: string) => void
  onBack: () => void
}

export function TimeSelection({
  barbershop,
  service,
  barber,
  date,
  onSelect,
  onBack,
}: TimeSelectionProps) {
  const supabase = createClient()

  const { data: timeSlots, isLoading } = useQuery({
    queryKey: ['available-times', barbershop.id, barber, date, service.id],
    queryFn: async () => {
      const formattedDate = format(date, 'yyyy-MM-dd')

      // Buscar agendamentos existentes para a data
      let query = supabase
        .from('appointments')
        .select('start_time, end_time')
        .eq('barbershop_id', barbershop.id)
        .eq('date', formattedDate)
        .neq('status', 'canceled')

      // Se um barbeiro específico foi selecionado, filtrar por ele
      if (barber && barber !== 'any') {
        query = query.eq('barber_id', barber.id)
      }

      const { data: appointments } = await query

      // Valores padrão se não existirem
      const openingTime = barbershop.opening_time || '09:00'
      const closingTime = barbershop.closing_time || '18:00'

      // Calcular horários disponíveis
      let slots = getAvailableTimeSlots(
        openingTime,
        closingTime,
        service.duration_minutes,
        appointments || []
      )

      // Se não tiver slots calculados, usar slots de demonstração
      if (!slots || slots.length === 0) {
        slots = [
          { time: '09:00', available: true },
          { time: '09:30', available: true },
          { time: '10:00', available: true },
          { time: '10:30', available: false },
          { time: '11:00', available: true },
          { time: '11:30', available: true },
          { time: '14:00', available: true },
          { time: '14:30', available: true },
          { time: '15:00', available: true },
          { time: '15:30', available: true },
          { time: '16:00', available: true },
          { time: '16:30', available: false },
          { time: '17:00', available: true },
          { time: '17:30', available: true },
        ]
      }

      return slots
    },
  })

  return (
    <div>
      <Button variant="ghost" onClick={onBack} className="mb-4 text-black hover:bg-amber-100">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-2xl font-bold mb-2 text-black">Escolha o horário</h2>
      <p className="text-sm text-gray-600 mb-6 font-semibold">
        📅 {format(date, "dd 'de' MMMM 'de' yyyy", { locale: pt })}
      </p>

      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Carregando horários...</p>
        </div>
      ) : timeSlots && timeSlots.length > 0 ? (
        <div>
          <p className="text-sm text-gray-600 mb-4">Horários disponíveis:</p>
          <div className="grid gap-2 grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
            {timeSlots.map((slot) => (
              <Button
                key={slot.time}
                onClick={() => onSelect(slot.time)}
                disabled={!slot.available}
                className={`h-14 font-bold text-base rounded-lg transition-all ${
                  slot.available
                    ? 'bg-black text-amber-400 hover:bg-amber-600 hover:text-black border-2 border-amber-400'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {slot.time}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <Card className="bg-amber-50 border-2 border-amber-300">
          <CardContent className="p-8 text-center">
            <p className="text-amber-900 font-semibold">
              Nenhum horário disponível para esta data.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
