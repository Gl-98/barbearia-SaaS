-- BarberFlow Database Schema
-- Execute este script no Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABLES
-- =============================================

-- Barbershops (barbearias)
CREATE TABLE barbershops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  logo_url TEXT,
  address TEXT,
  phone TEXT,
  whatsapp TEXT,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription_status TEXT DEFAULT 'trial' CHECK (subscription_status IN ('trial', 'active', 'canceled', 'expired')),
  opening_time TIME DEFAULT '09:00',
  closing_time TIME DEFAULT '19:00',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Barbers (barbeiros)
CREATE TABLE barbers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  photo_url TEXT,
  is_active BOOLEAN DEFAULT true,
  commission_percent DECIMAL(5,2) DEFAULT 50.00,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Services (serviços oferecidos)
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  price DECIMAL(10,2) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customers (clientes)
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(barbershop_id, phone)
);

-- Appointments (agendamentos)
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  barber_id UUID REFERENCES barbers(id) ON DELETE SET NULL,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  service_id UUID REFERENCES services(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'canceled', 'no_show')),
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
  notes TEXT,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  service_name TEXT NOT NULL,
  service_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions (assinaturas do Mercado Pago)
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  plan TEXT NOT NULL CHECK (plan IN ('basic', 'pro', 'premium')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'authorized', 'paused', 'canceled')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  mp_subscription_id TEXT UNIQUE,
  mp_preapproval_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments (histórico de pagamentos)
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL,
  barbershop_id UUID NOT NULL REFERENCES barbershops(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  payment_type TEXT NOT NULL CHECK (payment_type IN ('pix', 'credit_card', 'debit_card', 'cash')),
  mp_payment_id TEXT,
  mp_preference_id TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'refunded')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- INDEXES (para performance)
-- =============================================

CREATE INDEX idx_barbershops_slug ON barbershops(slug);
CREATE INDEX idx_barbershops_owner_id ON barbershops(owner_id);
CREATE INDEX idx_barbers_barbershop_id ON barbers(barbershop_id);
CREATE INDEX idx_services_barbershop_id ON services(barbershop_id);
CREATE INDEX idx_customers_barbershop_id ON customers(barbershop_id);
CREATE INDEX idx_appointments_barbershop_id ON appointments(barbershop_id);
CREATE INDEX idx_appointments_barber_id ON appointments(barber_id);
CREATE INDEX idx_appointments_date ON appointments(date);
CREATE INDEX idx_appointments_customer_id ON appointments(customer_id);
CREATE INDEX idx_subscriptions_barbershop_id ON subscriptions(barbershop_id);
CREATE INDEX idx_payments_appointment_id ON payments(appointment_id);
CREATE INDEX idx_payments_barbershop_id ON payments(barbershop_id);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE barbershops ENABLE ROW LEVEL SECURITY;
ALTER TABLE barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- =============================================
-- BARBERSHOPS POLICIES
-- =============================================

-- Donos podem ver apenas suas próprias barbearias
CREATE POLICY "Owners can view their own barbershops"
  ON barbershops FOR SELECT
  USING (auth.uid() = owner_id);

-- Donos podem atualizar suas próprias barbearias
CREATE POLICY "Owners can update their own barbershops"
  ON barbershops FOR UPDATE
  USING (auth.uid() = owner_id);

-- Donos podem criar barbearias
CREATE POLICY "Owners can create barbershops"
  ON barbershops FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

-- Qualquer pessoa pode visualizar barbearias para agendamento público (via slug)
CREATE POLICY "Public can view barbershops for booking"
  ON barbershops FOR SELECT
  USING (true);

-- =============================================
-- BARBERS POLICIES
-- =============================================

-- Donos podem gerenciar barbeiros da sua barbearia
CREATE POLICY "Owners can manage their barbers"
  ON barbers FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Público pode ver barbeiros ativos para agendamento
CREATE POLICY "Public can view active barbers"
  ON barbers FOR SELECT
  USING (is_active = true);

-- =============================================
-- SERVICES POLICIES
-- =============================================

-- Donos podem gerenciar serviços da sua barbearia
CREATE POLICY "Owners can manage their services"
  ON services FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Público pode ver serviços ativos para agendamento
CREATE POLICY "Public can view active services"
  ON services FOR SELECT
  USING (is_active = true);

-- =============================================
-- CUSTOMERS POLICIES
-- =============================================

-- Donos podem gerenciar clientes da sua barbearia
CREATE POLICY "Owners can manage their customers"
  ON customers FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Público pode criar clientes (ao fazer agendamento)
CREATE POLICY "Public can create customers"
  ON customers FOR INSERT
  WITH CHECK (true);

-- =============================================
-- APPOINTMENTS POLICIES
-- =============================================

-- Donos podem gerenciar agendamentos da sua barbearia
CREATE POLICY "Owners can manage their appointments"
  ON appointments FOR ALL
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Público pode criar agendamentos
CREATE POLICY "Public can create appointments"
  ON appointments FOR INSERT
  WITH CHECK (true);

-- Público pode visualizar seus próprios agendamentos (futuro: adicionar autenticação de cliente)
CREATE POLICY "Public can view appointments"
  ON appointments FOR SELECT
  USING (true);

-- =============================================
-- SUBSCRIPTIONS POLICIES
-- =============================================

-- Donos podem ver apenas suas assinaturas
CREATE POLICY "Owners can view their subscriptions"
  ON subscriptions FOR SELECT
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Sistema pode criar/atualizar assinaturas (via service role)
CREATE POLICY "System can manage subscriptions"
  ON subscriptions FOR ALL
  USING (true);

-- =============================================
-- PAYMENTS POLICIES
-- =============================================

-- Donos podem ver pagamentos da sua barbearia
CREATE POLICY "Owners can view their payments"
  ON payments FOR SELECT
  USING (
    barbershop_id IN (
      SELECT id FROM barbershops WHERE owner_id = auth.uid()
    )
  );

-- Sistema pode criar pagamentos (via service role ou webhook)
CREATE POLICY "System can create payments"
  ON payments FOR INSERT
  WITH CHECK (true);

-- =============================================
-- FUNCTIONS
-- =============================================

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar updated_at
CREATE TRIGGER update_barbershops_updated_at BEFORE UPDATE ON barbershops
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_barbers_updated_at BEFORE UPDATE ON barbers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- SEED DATA (opcional - para desenvolvimento)
-- =============================================

-- Você pode descomentar e ajustar para criar dados de teste
-- Primeiro, crie um usuário no Supabase Auth, depois use o UUID dele aqui

-- INSERT INTO barbershops (slug, name, address, phone, whatsapp, owner_id) VALUES
-- ('barbearia-exemplo', 'Barbearia Exemplo', 'Rua Exemplo, 123', '11999999999', '11999999999', 'SEU_USER_UUID_AQUI');
