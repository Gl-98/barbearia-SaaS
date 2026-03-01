import { addMinutes, format, parse, isBefore, isAfter, isEqual } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { TimeSlot } from '@/types/database'

export function formatDate(date: Date | string, formatStr: string = 'dd/MM/yyyy'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, formatStr, { locale: ptBR })
}

export function formatTime(time: string): string {
  return time.slice(0, 5) // HH:MM
}

export function parseTime(time: string): Date {
  return parse(time, 'HH:mm', new Date())
}

export function addMinutesToTime(time: string, minutes: number): string {
  const date = parseTime(time)
  const newDate = addMinutes(date, minutes)
  return format(newDate, 'HH:mm')
}

export function generateTimeSlots(
  startTime: string,
  endTime: string,
  intervalMinutes: number = 30
): string[] {
  const slots: string[] = []
  let currentTime = parseTime(startTime)
  const end = parseTime(endTime)

  while (isBefore(currentTime, end) || isEqual(currentTime, end)) {
    slots.push(format(currentTime, 'HH:mm'))
    currentTime = addMinutes(currentTime, intervalMinutes)
  }

  return slots
}

export function isTimeSlotAvailable(
  slot: string,
  serviceDuration: number,
  bookedSlots: { start_time: string; end_time: string }[],
  closingTime: string
): boolean {
  const slotStart = parseTime(slot)
  const slotEnd = addMinutes(slotStart, serviceDuration)
  const closing = parseTime(closingTime)

  // Verifica se o serviço termina antes do horário de fechamento
  if (isAfter(slotEnd, closing)) {
    return false
  }

  // Verifica se há conflito com agendamentos existentes
  for (const booked of bookedSlots) {
    const bookedStart = parseTime(booked.start_time)
    const bookedEnd = parseTime(booked.end_time)

    // Verifica se há sobreposição
    if (
      (isAfter(slotStart, bookedStart) && isBefore(slotStart, bookedEnd)) ||
      (isAfter(slotEnd, bookedStart) && isBefore(slotEnd, bookedEnd)) ||
      (isBefore(slotStart, bookedStart) && isAfter(slotEnd, bookedEnd)) ||
      isEqual(slotStart, bookedStart)
    ) {
      return false
    }
  }

  return true
}

export function getAvailableTimeSlots(
  openingTime: string,
  closingTime: string,
  serviceDuration: number,
  bookedAppointments: { start_time: string; end_time: string }[]
): TimeSlot[] {
  const allSlots = generateTimeSlots(openingTime, closingTime, 30)
  
  return allSlots.map(slot => ({
    time: slot,
    available: isTimeSlotAvailable(slot, serviceDuration, bookedAppointments, closingTime)
  }))
}
