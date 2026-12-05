-- 0056 and 0057 belong to the deferred Conecta work. Do not reuse their numbers.
-- The transport checkout records simulated payments only. Production PSP integration needs its own reviewed flow.
CREATE INDEX transport_payments_booking ON payments(booking_id);

CREATE TRIGGER transport_simulated_payment_only BEFORE INSERT ON payments
WHEN NEW.provider <> 'simulated' OR NEW.provider_payment_id IS NOT NULL
  OR NEW.status <> 'paid'
  OR NOT EXISTS(SELECT 1 FROM bookings b WHERE b.id=NEW.booking_id AND b.status='confirmed'
    AND b.amount_cents=NEW.amount_cents AND b.currency=NEW.currency)
  OR EXISTS(SELECT 1 FROM payments p WHERE p.booking_id=NEW.booking_id)
BEGIN SELECT RAISE(ABORT,'transport_payment_policy'); END;

CREATE TRIGGER transport_simulated_payment_immutable BEFORE UPDATE ON payments
WHEN NEW.id IS NOT OLD.id OR NEW.booking_id IS NOT OLD.booking_id OR NEW.provider IS NOT OLD.provider
  OR NEW.provider_payment_id IS NOT OLD.provider_payment_id OR NEW.method IS NOT OLD.method
  OR NEW.amount_cents IS NOT OLD.amount_cents OR NEW.currency IS NOT OLD.currency
  OR NEW.idempotency_key IS NOT OLD.idempotency_key OR NEW.created_at IS NOT OLD.created_at
  OR NEW.paid_at IS NOT OLD.paid_at
  OR (NEW.status IS NOT OLD.status AND NOT (OLD.provider='simulated' AND OLD.status='paid'
    AND NEW.status='refunded' AND EXISTS(SELECT 1 FROM bookings b WHERE b.id=OLD.booking_id AND b.status='cancelled')))
BEGIN SELECT RAISE(ABORT,'transport_payment_policy'); END;

CREATE TRIGGER transport_simulated_payment_no_delete BEFORE DELETE ON payments
BEGIN SELECT RAISE(ABORT,'transport_payment_policy'); END;

CREATE TRIGGER transport_payment_event_immutable BEFORE UPDATE ON payment_events
BEGIN SELECT RAISE(ABORT,'immutable_financial_event'); END;

CREATE TRIGGER transport_payment_event_no_delete BEFORE DELETE ON payment_events
BEGIN SELECT RAISE(ABORT,'immutable_financial_event'); END;

-- Manual platform receipts may be voided with a reason, preserving the original amount and reference.
CREATE TRIGGER platform_receipt_immutable BEFORE UPDATE ON platform_payments
WHEN NEW.id IS NOT OLD.id OR NEW.invoice_id IS NOT OLD.invoice_id OR NEW.amount_cents IS NOT OLD.amount_cents
  OR NEW.received_on IS NOT OLD.received_on OR NEW.reference IS NOT OLD.reference
  OR NEW.created_by IS NOT OLD.created_by OR NEW.created_at IS NOT OLD.created_at
  OR NOT (OLD.status='recorded' AND NEW.status='void' AND length(trim(COALESCE(NEW.void_reason,'')))>=2)
BEGIN SELECT RAISE(ABORT,'immutable_financial_event'); END;

CREATE TRIGGER platform_receipt_no_delete BEFORE DELETE ON platform_payments
BEGIN SELECT RAISE(ABORT,'immutable_financial_event'); END;

INSERT INTO schema_migrations(version) VALUES ('0058_transport_security');
