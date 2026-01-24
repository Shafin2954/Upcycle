-- Add public read policies for admin dashboard
-- This is a prototype - in production you'd use proper role-based access control

-- For profiles: Allow public read (admin dashboard)
CREATE POLICY "Anyone can read profiles" ON public.profiles
  FOR SELECT
  USING (true);

-- For orders: Allow public read (admin dashboard)
CREATE POLICY "Anyone can read orders" ON public.orders
  FOR SELECT
  USING (true);

-- For profiles: Allow authenticated users to delete their own (keeping existing behavior)
-- Already have profiles_select_own, profiles_insert_own, profiles_update_own

-- For orders: Allow deletion for admin
CREATE POLICY "Allow deletion of orders" ON public.orders
  FOR DELETE
  USING (true);
