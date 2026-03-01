'use client'

import { useState } from 'react'
import { Barbershop, Barber, Service } from '@/types/database'
import { BookingHeader } from './booking-header'
import { ServiceSelection } from './service-selection'
import { BarberSelection } from './barber-selection'
import { DateSelection } from './date-selection'
import { TimeSelection } from './time-selection'
import { CustomerForm } from './customer-form'
import { BookingSuccess } from './booking-success'

interface BookingFlowProps {
  barbershop: Barbershop
  services: Service[]
  barbers: Barber[]
}

type Step = 'service' | 'barber' | 'date' | 'time' | 'customer' | 'success'

export function BookingFlow({ barbershop, services, barbers }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>('service')
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null | 'any'>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [appointmentId, setAppointmentId] = useState<string | null>(null)

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service)
    setCurrentStep('barber')
  }

  const handleBarberSelect = (barber: Barber | 'any') => {
    setSelectedBarber(barber)
    setCurrentStep('date')
  }

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setCurrentStep('time')
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setCurrentStep('customer')
  }

  const handleBookingComplete = (id: string) => {
    setAppointmentId(id)
    setCurrentStep('success')
  }

  const handleBack = () => {
    switch (currentStep) {
      case 'barber':
        setCurrentStep('service')
        setSelectedService(null)
        break
      case 'date':
        setCurrentStep('barber')
        setSelectedBarber(null)
        break
      case 'time':
        setCurrentStep('date')
        setSelectedDate(null)
        break
      case 'customer':
        setCurrentStep('time')
        setSelectedTime(null)
        break
    }
  }

  const handleNewBooking = () => {
    setCurrentStep('service')
    setSelectedService(null)
    setSelectedBarber(null)
    setSelectedDate(null)
    setSelectedTime(null)
    setAppointmentId(null)
  }

  const stepNumber = {
    service: 1,
    barber: 2,
    date: 3,
    time: 4,
    customer: 5,
    success: 6,
  }[currentStep]

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <BookingHeader barbershop={barbershop} />

      {currentStep !== 'success' && (
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className={`h-2 w-12 rounded-full transition-colors ${
                  step <= stepNumber ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Passo {stepNumber} de 5
          </p>
        </div>
      )}

      {currentStep === 'service' && (
        <ServiceSelection
          services={services}
          onSelect={handleServiceSelect}
        />
      )}

      {currentStep === 'barber' && selectedService && (
        <BarberSelection
          barbers={barbers}
          onSelect={handleBarberSelect}
          onBack={handleBack}
        />
      )}

      {currentStep === 'date' && selectedService && (
        <DateSelection
          barbershop={barbershop}
          onSelect={handleDateSelect}
          onBack={handleBack}
        />
      )}

      {currentStep === 'time' && selectedService && selectedDate && (
        <TimeSelection
          barbershop={barbershop}
          service={selectedService}
          barber={selectedBarber}
          date={selectedDate}
          onSelect={handleTimeSelect}
          onBack={handleBack}
        />
      )}

      {currentStep === 'customer' && selectedService && selectedDate && selectedTime && (
        <CustomerForm
          barbershop={barbershop}
          service={selectedService}
          barber={selectedBarber}
          date={selectedDate}
          time={selectedTime}
          onSuccess={handleBookingComplete}
          onBack={handleBack}
        />
      )}

      {currentStep === 'success' && appointmentId && (
        <BookingSuccess
          barbershop={barbershop}
          appointmentId={appointmentId}
          onNewBooking={handleNewBooking}
        />
      )}
    </div>
  )
}
