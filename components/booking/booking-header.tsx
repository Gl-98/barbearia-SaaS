'use client'

import { Barbershop } from '@/types/database'
import Image from 'next/image'
import { MapPin, Phone, Clock } from 'lucide-react'

interface BookingHeaderProps {
  barbershop: Barbershop
}

export function BookingHeader({ barbershop }: BookingHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-black to-gray-900 rounded-lg shadow-lg p-6 mb-8 text-white">
      <div className="flex items-start gap-4">
        {barbershop.logo_url ? (
          <Image
            src={barbershop.logo_url}
            alt={barbershop.name}
            width={80}
            height={80}
            className="rounded-lg object-cover border-4 border-amber-500"
          />
        ) : (
          <div className="w-20 h-20 bg-amber-500 rounded-lg flex items-center justify-center border-4 border-amber-500">
            <span className="text-2xl font-bold text-black">
              {barbershop.name.charAt(0)}
            </span>
          </div>
        )}

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2 text-amber-400">{barbershop.name}</h1>
          
          <div className="space-y-1 text-sm text-gray-300">
            {barbershop.address && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>{barbershop.address}</span>
              </div>
            )}
            
            {barbershop.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{barbershop.phone}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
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
