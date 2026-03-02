# 🚀 Configuração do Supabase - Passo a Passo

## 1. Criar Conta e Projeto

1. Acesse: https://supabase.com/dashboard
2. Faça login com GitHub (recomendado) ou email
3. Clique em **"New Project"**
4. Preencha:
   - **Name**: BarberFlow (ou o que preferir)
   - **Database Password**: Crie uma senha forte (GUARDE!)
   - **Region**: South America (São Paulo) - mais próximo
   - **Pricing Plan**: Free
5. Clique em **"Create new project"**
6. Aguarde 2-3 minutos enquanto o projeto é criado ☕

---

## 2. Executar o Schema SQL

Quando o projeto estiver pronto:

1. No menu lateral, clique em **"SQL Editor"**
2. Clique em **"New query"**
3. Copie TODO o conteúdo do arquivo `schema.sql` deste projeto
4. Cole no editor SQL
5. Clique em **"Run"** (ou pressione Ctrl+Enter)
6. Deve aparecer **"Success. No rows returned"** ✅

---

## 3. Pegar as Credenciais

1. No menu lateral, clique em **"Settings"** (engrenagem)
2. Clique em **"API"**
3. Você verá duas informações importantes:

### Project URL
```
https://xxxxxxxxxxx.supabase.co
```

### API Keys
- **anon public**: `eyJhbGciOi...` (é seguro expor no frontend)
- **service_role**: `eyJhbGciOi...` (NUNCA exponha, só servidor)

---

## 4. Configurar o .env.local

Abra o arquivo `.env.local` na raiz do projeto e substitua:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA-CHAVE-ANON-AQUI
SUPABASE_SERVICE_ROLE_KEY=SUA-CHAVE-SERVICE-ROLE-AQUI

# O resto pode deixar vazio por enquanto
NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY=
MERCADO_PAGO_ACCESS_TOKEN=
MERCADO_PAGO_WEBHOOK_SECRET=

WHATSAPP_API_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 5. Reiniciar o Servidor

1. Pare o servidor (Ctrl+C no terminal)
2. Execute novamente: `npm run dev`
3. Acesse: http://localhost:3000

---

## 6. Inserir Dados de Teste

Para testar o sistema, você precisa criar:

1. **Uma barbearia**
2. **Alguns serviços**
3. **Alguns barbeiros**

### Opção A: Via SQL Editor (mais rápido)

No SQL Editor do Supabase, execute:

```sql
-- 1. Criar uma barbearia
INSERT INTO barbershops (id, name, slug, phone, address, city, state)
VALUES (
  gen_random_uuid(),
  'Barbearia Teste',
  'barbearia-teste',
  '11999999999',
  'Rua Teste, 123',
  'São Paulo',
  'SP'
);

-- 2. Pegar o ID da barbearia (copie o resultado)
SELECT id FROM barbershops WHERE slug = 'barbearia-teste';

-- 3. Criar serviços (substitua 'ID_DA_BARBEARIA' pelo ID copiado acima)
INSERT INTO services (barbershop_id, name, description, price, duration_minutes)
VALUES
  ('ID_DA_BARBEARIA', 'Corte Simples', 'Corte básico', 30.00, 30),
  ('ID_DA_BARBEARIA', 'Corte + Barba', 'Corte completo com barba', 50.00, 60),
  ('ID_DA_BARBEARIA', 'Barba', 'Apenas barba', 25.00, 30);

-- 4. Criar barbeiros (substitua 'ID_DA_BARBEARIA')
INSERT INTO barbers (barbershop_id, name, phone, avatar_url)
VALUES
  ('ID_DA_BARBEARIA', 'João Silva', '11988888888', NULL),
  ('ID_DA_BARBEARIA', 'Pedro Santos', '11977777777', NULL);
```

### Opção B: Via Dashboard (mais visual)

1. Vá em **"Table Editor"**
2. Selecione a tabela **"barbershops"**
3. Clique em **"Insert row"**
4. Repita para **"services"** e **"barbers"**

---

## 7. Testar o Agendamento

Acesse: `http://localhost:3000/barbearia-teste`

Você deve ver:
- ✅ Lista de serviços
- ✅ Seleção de barbeiro
- ✅ Calendário
- ✅ Horários disponíveis

---

## 🎉 Pronto!

Seu sistema está rodando localmente com banco de dados real!

## 📚 Links Úteis

- Dashboard: https://supabase.com/dashboard
- Documentação: https://supabase.com/docs
- SQL Editor: https://supabase.com/dashboard/project/_/sql

---

## ❓ Problemas Comuns

### "Failed to fetch" ou erro de CORS
- Verifique se as URLs no `.env.local` estão corretas
- Reinicie o servidor após alterar o `.env.local`

### "No rows returned" mas nada aparece
- Verifique se executou o `schema.sql` completo
- Verifique se inseriu dados de teste

### Página em branco
- Abra o console do navegador (F12) e veja os erros
- Verifique se o slug da barbearia está correto na URL
