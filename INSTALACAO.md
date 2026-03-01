# 🚀 Guia de Instalação - BarberFlow

## Pré-requisitos

- Node.js 18+ instalado
- Conta no [Supabase](https://supabase.com) (gratuita)
- Conta no [Mercado Pago](https://www.mercadopago.com.br) (opcional, para pagamentos)

## Passo 1: Instalar Dependências

```bash
cd barberflow
npm install
```

## Passo 2: Configurar Supabase

### 2.1. Criar Projeto

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Preencha os dados e aguarde a criação

### 2.2. Executar Schema SQL

1. No painel do Supabase, vá em **SQL Editor**
2. Clique em "New Query"
3. Copie todo o conteúdo do arquivo `schema.sql`
4. Cole no editor e clique em "Run"
5. Aguarde a execução (deve aparecer "Success")

### 2.3. Obter Credenciais

1. Vá em **Settings** > **API**
2. Copie:
   - **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
   - **anon/public key** (NEXT_PUBLIC_SUPABASE_ANON_KEY)
   - **service_role key** (SUPABASE_SERVICE_ROLE_KEY) - ⚠️ Manter em segredo!

## Passo 3: Configurar Variáveis de Ambiente

1. Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

2. Edite `.env.local` e preencha:

```env
# Supabase (obrigatório)
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Mercado Pago (opcional por enquanto)
NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY=
MERCADO_PAGO_ACCESS_TOKEN=
MERCADO_PAGO_WEBHOOK_SECRET=
```

## Passo 4: Criar Dados de Teste

Execute os seguintes comandos no **SQL Editor** do Supabase:

### 4.1. Criar um usuário de teste

1. Vá em **Authentication** > **Users**
2. Clique em "Add User"
3. Preencha email e senha
4. Copie o **UUID** do usuário criado

### 4.2. Criar uma barbearia de teste

```sql
-- Substitua 'SEU_USER_UUID' pelo UUID do usuário criado acima
INSERT INTO barbershops (slug, name, address, phone, whatsapp, owner_id, opening_time, closing_time)
VALUES (
  'barbearia-teste',
  'Barbearia Teste',
  'Rua Exemplo, 123 - Centro',
  '11999999999',
  '5511999999999',
  'SEU_USER_UUID',
  '09:00',
  '19:00'
);
```

### 4.3. Obter o ID da barbearia

```sql
SELECT id FROM barbershops WHERE slug = 'barbearia-teste';
```

Copie o `id` retornado e use nos próximos passos.

### 4.4. Criar serviços

```sql
-- Substitua 'UUID_DA_BARBEARIA' pelo ID obtido acima
INSERT INTO services (barbershop_id, name, description, duration_minutes, price, is_active)
VALUES 
  ('UUID_DA_BARBEARIA', 'Corte Masculino', 'Corte tradicional com máquina e tesoura', 30, 35.00, true),
  ('UUID_DA_BARBEARIA', 'Barba', 'Aparar e modelar barba', 20, 25.00, true),
  ('UUID_DA_BARBEARIA', 'Corte + Barba', 'Pacote completo', 50, 55.00, true),
  ('UUID_DA_BARBEARIA', 'Corte Infantil', 'Corte para crianças até 12 anos', 25, 30.00, true);
```

### 4.5. Criar barbeiros

```sql
-- Substitua 'UUID_DA_BARBEARIA' pelo ID da barbearia
INSERT INTO barbers (barbershop_id, name, is_active, commission_percent)
VALUES 
  ('UUID_DA_BARBEARIA', 'João Silva', true, 50.00),
  ('UUID_DA_BARBEARIA', 'Pedro Santos', true, 50.00),
  ('UUID_DA_BARBEARIA', 'Carlos Oliveira', true, 50.00);
```

## Passo 5: Executar o Projeto

```bash
npm run dev
```

Abra o navegador em: **http://localhost:3000/barbearia-teste**

Você deve ver a página de agendamento funcionando! 🎉

## Passo 6: Testar o Fluxo de Agendamento

1. Escolha um serviço (ex: Corte Masculino)
2. Escolha um barbeiro (ou "Qualquer profissional")
3. Escolha uma data (hoje ou amanhã)
4. Escolha um horário disponível
5. Preencha seus dados (nome e telefone)
6. Clique em "Confirmar Agendamento"
7. Deve aparecer a tela de sucesso ✅

## Verificando o Agendamento

Execute no SQL Editor:

```sql
SELECT 
  a.id,
  a.customer_name,
  a.service_name,
  a.date,
  a.start_time,
  a.status,
  b.name as barber_name
FROM appointments a
LEFT JOIN barbers b ON b.id = a.barber_id
ORDER BY a.created_at DESC
LIMIT 10;
```

## Problemas Comuns

### ❌ Erro: "Supabase URL not found"

- Certifique-se de que o arquivo `.env.local` existe
- Verifique se as variáveis estão preenchidas corretamente
- Reinicie o servidor (`npm run dev`)

### ❌ Página 404 ao acessar /barbearia-teste

- Verifique se a barbearia foi criada com o slug correto
- Execute: `SELECT * FROM barbershops WHERE slug = 'barbearia-teste'`

### ❌ Nenhum horário disponível

- Verifique os horários de abertura/fechamento da barbearia
- Certifique-se de que escolheu uma data futura

### ❌ Erro ao criar agendamento

- Verifique as RLS policies no Supabase
- Confira os logs do console (F12 no navegador)

## Próximos Passos

Agora que o sistema está funcionando:

1. ✅ Personalize a barbearia de teste (logo, endereço, horários)
2. ✅ Crie mais serviços e barbeiros
3. ✅ Teste o fluxo completo de agendamento
4. 🔜 Aguarde a implementação do **Dashboard** (próxima etapa)
5. 🔜 Configure o **Mercado Pago** para pagamentos

---

**Dúvidas?** Entre em contato ou abra uma issue no GitHub.
