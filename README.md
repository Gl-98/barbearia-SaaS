# BarberFlow 💈

Sistema SaaS completo para gerenciamento de barbearias com agendamento online.

## 🚀 Tecnologias

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **UI Components**: shadcn/ui + lucide-react + sonner
- **Backend**: Supabase (Auth + PostgreSQL + Storage)
- **Pagamentos**: Mercado Pago (Pix + Cartão + Assinaturas)
- **Validação**: Zod + React Hook Form
- **State Management**: TanStack Query
- **Calendário**: react-day-picker + date-fns

## 📁 Estrutura do Projeto

```
barberflow/
├── app/
│   ├── (auth)/              # Autenticação (login/registro)
│   ├── (booking)/[slug]/    # Página pública de agendamento ✅
│   ├── dashboard/           # Painel do dono (em desenvolvimento)
│   └── api/                 # Webhooks (Mercado Pago + WhatsApp)
├── components/
│   ├── ui/                  # Componentes shadcn/ui
│   ├── booking/             # Componentes do fluxo de agendamento ✅
│   └── dashboard/           # Componentes do dashboard
├── lib/
│   ├── supabase/            # Configuração Supabase ✅
│   ├── utils.ts             # Funções utilitárias ✅
│   └── date-utils.ts        # Funções de data/horário ✅
└── types/
    └── database.ts          # Tipos TypeScript ✅
```

## ✨ Funcionalidades Implementadas

### ✅ Página Pública de Agendamento `/[slug]`

Fluxo completo de agendamento para clientes:

1. **Seleção de Serviço**: Lista de serviços com preço e duração
2. **Seleção de Barbeiro**: Escolha específica ou "qualquer profissional"
3. **Seleção de Data**: Calendário com próximos 30 dias
4. **Seleção de Horário**: Slots disponíveis em tempo real (evita double-booking)
5. **Formulário do Cliente**: Validação com Zod
6. **Tela de Sucesso**: Confirmação + link para WhatsApp

**Destaques técnicos:**
- ✅ Cálculo inteligente de horários disponíveis
- ✅ Respeita duração do serviço
- ✅ Bloqueia horários já ocupados
- ✅ Responsivo (mobile-first)
- ✅ Loading states bonitos
- ✅ Notificação WhatsApp simulada (console.log)

## 🗄️ Banco de Dados

O arquivo `schema.sql` contém:

- ✅ 7 tabelas principais (barbershops, barbers, services, customers, appointments, subscriptions, payments)
- ✅ Indexes para performance
- ✅ Row Level Security (RLS) completo
- ✅ Triggers para updated_at
- ✅ Políticas multi-tenant (cada dono vê apenas seus dados)

## 🔧 Configuração

### 1. Clone e instale dependências

```bash
npm install
```

### 2. Configure o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Execute o script `schema.sql` no SQL Editor
3. Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

4. Preencha as variáveis de ambiente

### 3. Execute o projeto

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 📋 Próximos Passos

### 🔜 Em Desenvolvimento

1. **Autenticação** (login/registro com Supabase Auth)
2. **Dashboard do Dono**:
   - Agenda do dia/semana
   - Gerenciar barbeiros e serviços
   - Lista de clientes
   - Relatórios
   - Configurações da barbearia
3. **Integração Mercado Pago**:
   - Pagamento Pix antecipado (opcional)
   - Assinaturas recorrentes
   - Webhooks

### 🎯 Backlog

- Upload de imagens (logo + fotos de barbeiros)
- Notificações WhatsApp reais
- Dashboard de métricas avançadas
- Sistema de avaliações
- Dark mode
- PWA

## 🧪 Testando Localmente

Para testar a página de agendamento:

1. Crie uma barbearia manualmente no Supabase:

```sql
INSERT INTO barbershops (slug, name, address, phone, whatsapp, owner_id)
VALUES ('barbearia-teste', 'Barbearia Teste', 'Rua Teste, 123', '11999999999', '11999999999', 'SEU_USER_UUID');
```

2. Adicione alguns serviços:

```sql
INSERT INTO services (barbershop_id, name, duration_minutes, price, is_active)
VALUES 
  ('UUID_DA_BARBEARIA', 'Corte Masculino', 30, 35.00, true),
  ('UUID_DA_BARBEARIA', 'Barba', 20, 25.00, true),
  ('UUID_DA_BARBEARIA', 'Corte + Barba', 50, 55.00, true);
```

3. Adicione barbeiros:

```sql
INSERT INTO barbers (barbershop_id, name, is_active)
VALUES 
  ('UUID_DA_BARBEARIA', 'João Silva', true),
  ('UUID_DA_BARBEARIA', 'Pedro Santos', true);
```

4. Acesse: `http://localhost:3000/barbearia-teste`

## 📝 Licença

MIT

---

**Criado com ❤️ para revolucionar o agendamento em barbearias**
