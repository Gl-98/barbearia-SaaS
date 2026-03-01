import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { BookingFlow } from '@/components/booking/booking-flow'
import { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface BookingPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: BookingPageProps): Promise<Metadata> {
  const { slug } = await params
  
  // Verificar se Supabase está configurado
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return {
      title: 'BarberFlow - Configure o Supabase',
    }
  }

  const supabase = await createClient()
  
  const { data: barbershop } = await supabase
    .from('barbershops')
    .select('name, address')
    .eq('slug', slug)
    .single()

  if (!barbershop) {
    return {
      title: 'Barbearia não encontrada',
    }
  }

  return {
    title: `${barbershop.name} - Agendar Horário`,
    description: `Agende seu horário na ${barbershop.name}. ${barbershop.address || ''}`,
  }
}

export default async function BookingPage({ params }: BookingPageProps) {
  const { slug } = await params

  // Verificar se Supabase está configurado
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold mb-4">⚙️ Configuração Necessária</h1>
            <p className="text-muted-foreground mb-4">
              Para testar a funcionalidade de agendamento, você precisa configurar o Supabase primeiro.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold mb-2">📋 Passos rápidos:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Crie uma conta gratuita em <a href="https://supabase.com" target="_blank" className="text-primary underline">supabase.com</a></li>
                <li>Crie um novo projeto</li>
                <li>Execute o arquivo <code className="bg-gray-200 px-1 rounded">schema.sql</code> no SQL Editor</li>
                <li>Copie as credenciais e atualize o arquivo <code className="bg-gray-200 px-1 rounded">.env.local</code></li>
                <li>Crie dados de teste (barbearia, serviços, barbeiros)</li>
                <li>Reinicie o servidor</li>
              </ol>
            </div>

            <div className="flex gap-3">
              <Button asChild>
                <Link href="/">Voltar para o início</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://github.com/seu-repo/barberflow/blob/main/INSTALACAO.md" target="_blank">
                  Ver Guia Completo
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const supabase = await createClient()

  // Buscar dados da barbearia
  const { data: barbershop, error: barbershopError } = await supabase
    .from('barbershops')
    .select('*')
    .eq('slug', slug)
    .single()

  if (barbershopError || !barbershop) {
    notFound()
  }

  // Buscar serviços ativos
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('barbershop_id', barbershop.id)
    .eq('is_active', true)
    .order('price')

  // Buscar barbeiros ativos
  const { data: barbers } = await supabase
    .from('barbers')
    .select('*')
    .eq('barbershop_id', barbershop.id)
    .eq('is_active', true)
    .order('name')

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <BookingFlow
        barbershop={barbershop}
        services={services || []}
        barbers={barbers || []}
      />
    </div>
  )
}

