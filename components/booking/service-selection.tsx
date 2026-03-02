'use client'

import { Service } from '@/types/database'
import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { Clock, Scissors } from 'lucide-react'
import Image from 'next/image'

interface ServiceSelectionProps {
  services: Service[]
  onSelect: (service: Service) => void
}

const serviceIcons: Record<string, string> = {
  'Corte Masculino': '✂️',
  'Corte Feminino': '👩',
  'Barba': '🧔',
  'Pedicure': '👣',
  'Sobrancelha': '🪮',
  'Cabelo': '💇',
}

export function ServiceSelection({ services, onSelect }: ServiceSelectionProps) {
  if (services.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">
            Nenhum serviço disponível no momento.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">Escolha o serviço</h2>
      
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Card
            key={service.id}
            className="cursor-pointer hover:shadow-lg transition-all border-2 border-gray-200 hover:border-amber-500 bg-white rounded-lg overflow-hidden"
            onClick={() => onSelect(service)}
          >
            <div className="w-full h-40 bg-gradient-to-br from-black to-gray-800 flex items-center justify-center relative overflow-hidden">
              <span className="text-6xl opacity-30">{serviceIcons[service.name] || '✂️'}</span>
              <div className="absolute inset-0 bg-black/20 hover:bg-black/30 transition-all"></div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-black flex-1">{service.name}</h3>
                <span className="text-2xl font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded ml-2 whitespace-nowrap">
                  R$ {(service.price).toFixed(2)}
                </span>
              </div>
              
              {service.description && (
                <p className="text-sm text-gray-600 mb-3">
                  {service.description}
                </p>
              )}
              
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 p-2 rounded font-semibold">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{service.duration_minutes} minutos</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
