'use client'

import { Barbershop, Barber, Service } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'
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

      // Calcular horários disponíveis
      const slots = getAvailableTimeSlots(
        barbershop.opening_time,
        barbershop.closing_time,
        service.duration_minutes,
        appointments || []
      )

      return slots
    },
  })

  return (
    <div>
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-xl font-semibold mb-2">Escolha o horário</h2>
      <p className="text-sm text-muted-foreground mb-4">
        {format(date, "dd 'de' MMMM", { locale: require('date-fns/locale/pt-BR') })}
      </p>

      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Carregando horários...</p>
        </div>
      ) : timeSlots && timeSlots.length > 0 ? (
        <div className="grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
          {timeSlots.map((slot) => (
            <Button
              key={slot.time}
              variant={slot.available ? 'outline' : 'ghost'}
              disabled={!slot.available}
              onClick={() => onSelect(slot.time)}
              className="h-12"
            >
              {slot.time}
            </Button>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">
              Nenhum horário disponível para esta data.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
