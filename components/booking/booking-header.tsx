'use client'

import { Barbershop } from '@/types/database'
import Image from 'next/image'
import { MapPin, Phone, Clock } from 'lucide-react'

interface BookingHeaderProps {
  barbershop: Barbershop
}

export function BookingHeader({ barbershop }: BookingHeaderProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
      <div className="flex items-start gap-4">
        {barbershop.logo_url ? (
          <Image
            src={barbershop.logo_url}
            alt={barbershop.name}
            width={80}
            height={80}
            className="rounded-lg object-cover"
          />
        ) : (
          <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-400">
              {barbershop.name.charAt(0)}
            </span>
          </div>
        )}

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{barbershop.name}</h1>
          
          <div className="space-y-1 text-sm text-muted-foreground">
            {barbershop.address && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{barbershop.address}</span>
              </div>
            )}
            
            {barbershop.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{barbershop.phone}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>
                {barbershop.opening_time} - {barbershop.closing_time}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
