-- Importe devuelto en centavos. Una devolución parcial no cambia el estado de la orden.
ALTER TABLE ordenes ADD COLUMN devuelto INTEGER NOT NULL DEFAULT 0;
CREATE INDEX ordenes_creado ON ordenes (creado);
