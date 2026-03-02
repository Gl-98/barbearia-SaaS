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
        className="mb-4 text-black hover:bg-amber-100"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar
      </Button>

      <h2 className="text-2xl font-bold mb-4 text-black">Escolha o profissional</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Opção "Qualquer barbeiro" */}
        <Card
          className="cursor-pointer border-2 border-gray-200 hover:border-amber-500 hover:shadow-lg transition-all bg-white"
          onClick={() => onSelect('any')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <h3 className="font-bold text-black">Qualquer profissional</h3>
                <p className="text-sm text-gray-600">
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
            className="cursor-pointer border-2 border-gray-200 hover:border-amber-500 hover:shadow-lg transition-all bg-white"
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
                    className="rounded-full object-cover border-3 border-amber-500"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-amber-400">
                      {barber.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-black">{barber.name}</h3>
                  <p className="text-sm text-gray-600">
                    Barbeiro experiente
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
