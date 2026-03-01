'use client'

import { Barber } from '@/types/database'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Users } from 'lucide-react'
import Image from 'next/image'

interface BarberSelectionProps {
  barbers: Barber[]
  onSelect: (barber: Barber | 'any') => void
  onBack: () => void
}

export function BarberSelection({ barbers, onSelect, onBack }: BarberSelectionProps) {
  return (
    <div>
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-4"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-xl font-semibold mb-4">Escolha o profissional</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Opção "Qualquer barbeiro" */}
        <Card
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => onSelect('any')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <h3 className="font-semibold">Qualquer profissional</h3>
                <p className="text-sm text-muted-foreground">
                  Primeiro disponível
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Barbeiros específicos */}
        {barbers.map((barber) => (
          <Card
            key={barber.id}
            className="cursor-pointer hover:border-primary transition-colors"
            onClick={() => onSelect(barber)}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                {barber.photo_url ? (
                  <Image
                    src={barber.photo_url}
                    alt={barber.name}
                    width={64}
                    height={64}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-gray-400">
                      {barber.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <h3 className="font-semibold">{barber.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Profissional
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
