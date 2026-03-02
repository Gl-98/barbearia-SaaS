'use client'

import { Barbershop, Barber, Service } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { formatCurrency } from '@/lib/utils'
import { addMinutesToTime } from '@/lib/date-utils'

const customerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  phone: z.string().min(10, 'Telefone inválido').max(11, 'Telefone inválido'),
  notes: z.string().optional(),
})

type CustomerFormData = z.infer<typeof customerSchema>

interface CustomerFormProps {
  barbershop: Barbershop
  service: Service
  barber: Barber | 'any' | null
  date: Date
  time: string
  onSuccess: (appointmentId: string) => void
  onBack: () => void
}

export function CustomerForm({
  barbershop,
  service,
  barber,
  date,
  time,
  onSuccess,
  onBack,
}: CustomerFormProps) {
  const supabase = createClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
  })

  const createAppointmentMutation = useMutation({
    mutationFn: async (data: CustomerFormData) => {
      // 1. Criar ou buscar cliente
      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('id')
        .eq('barbershop_id', barbershop.id)
        .eq('phone', data.phone)
        .single()

      let customerId = existingCustomer?.id

      if (!customerId) {
        const { data: newCustomer, error: customerError } = await supabase
          .from('customers')
          .insert({
            barbershop_id: barbershop.id,
            name: data.name,
            phone: data.phone,
          })
          .select('id')
          .single()

        if (customerError) throw customerError
        customerId = newCustomer.id
      }

      // 2. Criar agendamento
      const endTime = addMinutesToTime(time, service.duration_minutes)

      const appointmentData = {
        barbershop_id: barbershop.id,
        barber_id: barber && barber !== 'any' ? barber.id : null,
        customer_id: customerId,
        service_id: service.id,
        date: format(date, 'yyyy-MM-dd'),
        start_time: time,
        end_time: endTime,
        status: 'pending',
        payment_status: 'unpaid',
        notes: data.notes,
        customer_name: data.name,
        customer_phone: data.phone,
        service_name: service.name,
        service_price: service.price,
      }

      const { data: appointment, error: appointmentError } = await supabase
        .from('appointments')
        .insert(appointmentData)
        .select('id')
        .single()

      if (appointmentError) throw appointmentError

      // 3. Simular notificação WhatsApp (console.log)
      console.log('📱 Notificação WhatsApp:', {
        to: barbershop.whatsapp,
        message: `Novo agendamento!\n\nCliente: ${data.name}\nServiço: ${service.name}\nData: ${format(date, "dd/MM/yyyy", { locale: ptBR })}\nHorário: ${time}\nValor: ${formatCurrency(service.price)}`,
      })

      return appointment.id
    },
    onSuccess: (appointmentId) => {
      toast.success('Agendamento realizado com sucesso!')
      onSuccess(appointmentId)
    },
    onError: (error) => {
      console.error('Erro ao criar agendamento:', error)
      toast.error('Erro ao criar agendamento. Tente novamente.')
    },
  })

  const onSubmit = (data: CustomerFormData) => {
    createAppointmentMutation.mutate(data)
  }

  return (
    <div>
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-2xl font-bold mb-4 text-black">Confirme seus dados</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Resumo do agendamento */}
        <Card className="border-2 border-gray-200">
          <CardHeader className="bg-black text-white border-b-2 border-gray-200">
            <CardTitle className="text-amber-400">Resumo do Agendamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-6">
            <div className="pb-3 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-600">Serviço</p>
              <p className="font-bold text-black text-lg">{service.name}</p>
              <p className="text-sm text-gray-600 mt-1">
                {service.duration_minutes} min • <span className="font-bold text-amber-600">{formatCurrency(service.price)}</span>
              </p>
            </div>

            {barber && barber !== 'any' && (
              <div className="pb-3 border-b border-gray-200">
                <p className="text-sm font-semibold text-gray-600">Profissional</p>
                <p className="font-bold text-black">{barber.name}</p>
              </div>
            )}

            <div>
              <p className="text-sm font-semibold text-gray-600">Data e Horário</p>
              <p className="font-bold text-black text-lg">
                {format(date, "dd 'de' MMMM", { locale: ptBR })} às <span className="text-amber-600">{time}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Formulário */}
        <Card className="border-2 border-gray-200">
          <CardHeader className="bg-black text-white border-b-2 border-gray-200">
            <CardTitle className="text-amber-400">Seus Dados</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="name" className="font-bold text-black">Nome completo *</Label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder="João Silva"
                  className="border-2 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
                {errors.name && (
                  <p className="text-sm text-red-600 font-semibold mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="font-bold text-black">Telefone/WhatsApp *</Label>
                <Input
                  id="phone"
                  {...register('phone')}
                  placeholder="11999999999"
                  maxLength={11}
                  className="border-2 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 font-semibold mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="notes" className="font-bold text-black">Observações (opcional)</Label>
                <Input
                  id="notes"
                  {...register('notes')}
                  placeholder="Alguma preferência ou observação?"
                  className="border-2 border-gray-300 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-black text-amber-400 font-bold hover:bg-amber-600 hover:text-black border-2 border-amber-400 h-12 text-base"
                disabled={createAppointmentMutation.isPending}
              >
                {createAppointmentMutation.isPending
                  ? 'Confirmando...'
                  : 'Confirmar Agendamento'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
