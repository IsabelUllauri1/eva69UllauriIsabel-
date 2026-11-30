CREATE TABLE IF NOT EXISTS pedidos (
  codigo TEXT PRIMARY KEY NOT NULL CHECK (substr(codigo, 4, 1) = '-'),
  cliente TEXT NOT NULL,
  categoria TEXT NOT NULL,
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario REAL NOT NULL CHECK (precio_unitario >= 0),
  total REAL NOT NULL CHECK (total >= 0),
  codigo_despacho TEXT NOT NULL
) STRICT;

