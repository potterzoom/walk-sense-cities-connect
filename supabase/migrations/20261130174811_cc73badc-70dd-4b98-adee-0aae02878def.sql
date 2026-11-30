-- 1. alert_rules (remove open/auth-only policies -> default-deny for client, service_role retains access)
DROP POLICY IF EXISTS "Authenticated users can create alert rules" ON public.alert_rules;
DROP POLICY IF EXISTS "Users can delete alert rules" ON public.alert_rules;
DROP POLICY IF EXISTS "Users can update alert rules" ON public.alert_rules;
DROP POLICY IF EXISTS "Users can view alert rules" ON public.alert_rules;

-- 2. notifications
DROP POLICY IF EXISTS "System can create notifications" ON public.notifications;
CREATE POLICY "Authenticated users can create own notifications"
  ON public.notifications
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- 3. controlled_medications
DROP POLICY IF EXISTS "Users can manage controlled medications" ON public.controlled_medications;
CREATE POLICY "Pharmacy users can manage own controlled medications"
  ON public.controlled_medications
  FOR ALL
  TO authenticated
  USING (auth.uid() = pharmacy_user_id)
  WITH CHECK (auth.uid() = pharmacy_user_id);

-- 4. pets
DROP POLICY IF EXISTS "Public can update pets" ON public.pets;
DROP POLICY IF EXISTS "Public can view pets" ON public.pets;
DROP POLICY IF EXISTS "Public can create pets" ON public.pets;

-- 5. logs_auditoria
DROP POLICY IF EXISTS "Public can create audit logs" ON public.logs_auditoria;
DROP POLICY IF EXISTS "Public can view audit logs" ON public.logs_auditoria;
CREATE POLICY "Users can view own audit logs"
  ON public.logs_auditoria
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = user_id);
CREATE POLICY "Users can create own audit logs"
  ON public.logs_auditoria
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = user_id);

-- 6. vet_appointments
DROP POLICY IF EXISTS "Public can update vet appointments" ON public.vet_appointments;
DROP POLICY IF EXISTS "Public can view vet appointments" ON public.vet_appointments;
DROP POLICY IF EXISTS "Public can create vet appointments" ON public.vet_appointments;

-- 7. community_reports
DROP POLICY IF EXISTS "Users can view all community reports" ON public.community_reports;
CREATE POLICY "Users can view own community reports"
  ON public.community_reports
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 8. product_batches
DROP POLICY IF EXISTS "Users can manage product batches" ON public.product_batches;

-- 9. temperature_readings
DROP POLICY IF EXISTS "IoT devices can insert temperature readings" ON public.temperature_readings;
DROP POLICY IF EXISTS "Users can view temperature readings" ON public.temperature_readings;

-- 10. electronic_invoices
DROP POLICY IF EXISTS "Users can manage electronic invoices" ON public.electronic_invoices;

-- 11. invoice_items
DROP POLICY IF EXISTS "Users can insert invoice items" ON public.invoice_items;
DROP POLICY IF EXISTS "Users can view invoice items" ON public.invoice_items;

-- 12. inventory_movements
DROP POLICY IF EXISTS "Users can manage inventory movements" ON public.inventory_movements;
CREATE POLICY "Users can manage own inventory movements"
  ON public.inventory_movements
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 13. doctors
DROP POLICY IF EXISTS "Doctors can view all doctors" ON public.doctors;
DROP POLICY IF EXISTS "System can insert doctors" ON public.doctors;
CREATE POLICY "Doctors can view own profile"
  ON public.doctors
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Doctors can insert own profile"
  ON public.doctors
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 14. smart_alerts
DROP POLICY IF EXISTS "Users can update smart alerts" ON public.smart_alerts;
DROP POLICY IF EXISTS "System can create smart alerts" ON public.smart_alerts;
DROP POLICY IF EXISTS "Users can view smart alerts" ON public.smart_alerts;

-- 15. arcsa_reports
DROP POLICY IF EXISTS "Users can manage ARCSA reports" ON public.arcsa_reports;

-- 16. audit_log_enhanced
DROP POLICY IF EXISTS "System can create audit logs" ON public.audit_log_enhanced;
DROP POLICY IF EXISTS "Users can view audit logs" ON public.audit_log_enhanced;
CREATE POLICY "Users can view own enhanced audit logs"
  ON public.audit_log_enhanced
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users can create own enhanced audit logs"
  ON public.audit_log_enhanced
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);