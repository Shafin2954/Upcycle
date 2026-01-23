-- Create orders table to store customer orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  items JSONB NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'delivered', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS orders_email_idx ON public.orders(customer_email);
CREATE INDEX IF NOT EXISTS orders_status_idx ON public.orders(status);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders(created_at DESC);

-- Enable RLS (Row Level Security) - but allow public inserts for orders
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert orders (public storefront)
CREATE POLICY "Allow public order creation" ON public.orders
  FOR INSERT
  WITH CHECK (true);

-- Only allow reading orders with the service role (admin access)
-- This ensures customers can't see other customers' orders
CREATE POLICY "Allow service role to read orders" ON public.orders
  FOR SELECT
  USING (auth.role() = 'service_role');

-- Allow service role to update orders
CREATE POLICY "Allow service role to update orders" ON public.orders
  FOR UPDATE
  USING (auth.role() = 'service_role');
