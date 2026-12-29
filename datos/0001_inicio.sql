-- Mensajes del formulario. Se borran solos a los doce meses.
CREATE TABLE solicitudes (
  folio TEXT PRIMARY KEY, creado TEXT NOT NULL, nombre TEXT NOT NULL, contacto TEXT NOT NULL, negocio TEXT NOT NULL DEFAULT '',
  plan TEXT NOT NULL, mensaje TEXT NOT NULL DEFAULT '', de TEXT NOT NULL DEFAULT '', version TEXT NOT NULL,
  huella TEXT NOT NULL, dudoso INTEGER NOT NULL DEFAULT 0, avisado TEXT
) STRICT;
CREATE INDEX solicitudes_huella ON solicitudes (huella, creado);
CREATE INDEX solicitudes_creado ON solicitudes (creado);
-- Pagos. Nunca guarda datos de tarjeta, solo las referencias de Stripe.
CREATE TABLE ordenes (
  folio TEXT PRIMARY KEY, creado TEXT NOT NULL, estado TEXT NOT NULL CHECK (estado IN ('abierta','pagada','vencida','devuelta')),
  plan TEXT NOT NULL, centavos INTEGER NOT NULL CHECK (centavos > 0), precio INTEGER NOT NULL,
  nombre TEXT NOT NULL, contacto TEXT NOT NULL, negocio TEXT NOT NULL DEFAULT '', mensaje TEXT NOT NULL DEFAULT '',
  de TEXT NOT NULL DEFAULT '', version TEXT NOT NULL, sesion TEXT UNIQUE, intento TEXT, pagado TEXT, avisado TEXT
) STRICT;
CREATE INDEX ordenes_intento ON ordenes (intento);
