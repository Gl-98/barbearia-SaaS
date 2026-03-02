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
      <Card className="border-2 border-amber-500 shadow-lg">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-20 h-20 text-amber-500" />
          </div>

          <h2 className="text-3xl font-bold mb-2 text-black">
            ✅ Agendamento Confirmado!
          </h2>

          <p className="text-gray-700 mb-6 text-base font-semibold">
            Seu agendamento foi realizado com sucesso. Você receberá uma
            confirmação no WhatsApp em breve.
          </p>

          <div className="bg-amber-50 rounded-lg p-6 mb-6 text-left border-2 border-amber-300">
            <p className="text-sm text-gray-600 mb-2 font-semibold">
              Número do agendamento
            </p>
            <p className="font-mono font-bold text-xl text-black">#{appointmentId.slice(0, 8)}</p>
            <p className="text-xs text-gray-600 mt-3">Guarde este número para referência</p>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={onNewBooking} 
              className="w-full bg-black text-amber-400 font-bold hover:bg-amber-600 hover:text-black border-2 border-amber-400 h-12 text-base"
            >
              Fazer Novo Agendamento
            </Button>

            {barbershop.whatsapp && (
              <Button
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold hover:from-green-600 hover:to-green-700 h-12 text-base"
                onClick={() => {
                  const message = `Olá! Acabei de fazer um agendamento (#${appointmentId.slice(0, 8)})`
                  window.open(
                    `https://wa.me/${barbershop.whatsapp}?text=${encodeURIComponent(message)}`,
                    '_blank'
                  )
                }}
              >
                💬 Enviar Mensagem no WhatsApp
              </Button>
            )}
          </div>

          <p className="text-xs text-gray-600 mt-6 bg-gray-50 p-4 rounded-lg">
            <strong>Caso precise cancelar ou reagendar:</strong> Entre em contato através do
            WhatsApp: <span className="font-bold text-black">{barbershop.whatsapp || barbershop.phone}</span>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
