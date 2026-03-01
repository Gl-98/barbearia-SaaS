import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Users, Scissors, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            BarberFlow 💈
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Sistema completo de agendamento online para barbearias
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/dashboard">Acessar Dashboard</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/barbearia-teste">Ver Demo</Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Agendamento Online</h3>
              <p className="text-sm text-muted-foreground">
                Seus clientes agendam 24/7 sem precisar ligar
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Multi-barbeiro</h3>
              <p className="text-sm text-muted-foreground">
                Gerencie múltiplos profissionais e serviços
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Scissors className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Serviços Personalizados</h3>
              <p className="text-sm text-muted-foreground">
                Configure seus serviços, preços e durações
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Relatórios</h3>
              <p className="text-sm text-muted-foreground">
                Acompanhe faturamento e desempenho
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Pronto para modernizar sua barbearia?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Comece gratuitamente e veja como é fácil gerenciar seus agendamentos
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">Criar Conta Grátis</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            BarberFlow © 2026 - Sistema SaaS para Barbearias
          </p>
        </div>
      </footer>
    </div>
  )
}

