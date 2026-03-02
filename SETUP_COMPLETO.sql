-- ================================================================
-- SETUP SUPER SIMPLES
-- ================================================================

-- 1. DESABILITAR RLS
ALTER TABLE barbershops DISABLE ROW LEVEL SECURITY;
ALTER TABLE barbers DISABLE ROW LEVEL SECURITY;
ALTER TABLE services DISABLE ROW LEVEL SECURITY;
ALTER TABLE customers DISABLE ROW LEVEL SECURITY;
ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;

-- 2. PERMITIR NULL no owner_id
ALTER TABLE barbershops ALTER COLUMN owner_id DROP NOT NULL;

-- 3. APAGAR DADOS ANTIGOS
DELETE FROM appointments;
DELETE FROM customers;
DELETE FROM services;
DELETE FROM barbers;
DELETE FROM barbershops;

-- 4. INSERIR BARBEARIA
INSERT INTO barbershops (slug, name, address, phone, whatsapp, owner_id)
VALUES ('barbearia-teste', 'Barbearia Teste', 'Rua Teste, 123', '(11) 99999-9999', '(11) 99999-9999', NULL);

-- 5. INSERIR BARBEIROS (pegando ID da barbearia)
INSERT INTO barbers (barbershop_id, name, is_active)
SELECT id, 'João Silva', true FROM barbershops WHERE slug = 'barbearia-teste'
UNION ALL
SELECT id, 'Pedro Santos', true FROM barbershops WHERE slug = 'barbearia-teste'
UNION ALL
SELECT id, 'Carlos Oliveira', true FROM barbershops WHERE slug = 'barbearia-teste';

-- 6. INSERIR SERVIÇOS
INSERT INTO services (barbershop_id, name, description, duration_minutes, price, is_active)
SELECT id, 'Corte Simples', 'Corte básico', 30, 30.00, true FROM barbershops WHERE slug = 'barbearia-teste'
UNION ALL
SELECT id, 'Corte + Barba', 'Corte com barba', 60, 50.00, true FROM barbershops WHERE slug = 'barbearia-teste'
UNION ALL
SELECT id, 'Barba', 'Apenas barba', 30, 25.00, true FROM barbershops WHERE slug = 'barbearia-teste'
UNION ALL
SELECT id, 'Sobrancelha', 'Design', 20, 20.00, true FROM barbershops WHERE slug = 'barbearia-teste';

-- ✅ PRONTO!
