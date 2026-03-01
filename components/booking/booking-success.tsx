'use client'

import { Barbershop } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

interface BookingSuccessProps {
  barbershop: Barbershop
  appointmentId: string
  onNewBooking: () => void
}

export function BookingSuccess({
  barbershop,
  appointmentId,
  onNewBooking,
}: BookingSuccessProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-20 h-20 text-green-500" />
          </div>

          <h2 className="text-2xl font-bold mb-2">
            Agendamento Confirmado!
          </h2>

          <p className="text-muted-foreground mb-6">
            Seu agendamento foi realizado com sucesso. Você receberá uma
            confirmação no WhatsApp em breve.
          </p>

          <div className="bg-muted rounded-lg p-4 mb-6 text-left">
            <p className="text-sm text-muted-foreground mb-1">
              Número do agendamento
            </p>
            <p className="font-mono font-semibold">#{appointmentId.slice(0, 8)}</p>
          </div>

          <div className="space-y-3">
            <Button onClick={onNewBooking} className="w-full">
              Fazer Novo Agendamento
            </Button>

            {barbershop.whatsapp && (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  const message = `Olá! Acabei de fazer um agendamento (#${appointmentId.slice(0, 8)})`
                  window.open(
                    `https://wa.me/${barbershop.whatsapp}?text=${encodeURIComponent(message)}`,
                    '_blank'
                  )
                }}
              >
                Enviar Mensagem no WhatsApp
              </Button>
            )}
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            Caso precise cancelar ou reagendar, entre em contato através do
            WhatsApp: {barbershop.whatsapp || barbershop.phone}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
