'use client'

import { Service } from '@/types/database'
import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { Clock } from 'lucide-react'

interface ServiceSelectionProps {
  services: Service[]
  onSelect: (service: Service) => void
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
      <h2 className="text-xl font-semibold mb-4">Escolha o serviço</h2>
      
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Card
            key={service.id}
            className="cursor-pointer hover:border-primary transition-colors"
            onClick={() => onSelect(service)}
          >
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{service.name}</h3>
                <span className="text-xl font-bold text-primary">
                  {formatCurrency(service.price)}
                </span>
              </div>
              
              {service.description && (
                <p className="text-sm text-muted-foreground mb-3">
                  {service.description}
                </p>
              )}
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{service.duration_minutes} minutos</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
