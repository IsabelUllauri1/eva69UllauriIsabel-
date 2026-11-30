import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const archivo = process.env.PEDIDOS_DB ?? new URL('./pedidos.sqlite', import.meta.url);
const db = new DatabaseSync(archivo);
const esquema = readFileSync(new URL('./esquema.sql', import.meta.url), 'utf8');
db.exec(esquema);

const insertar = db.prepare(`
  INSERT INTO pedidos (codigo, cliente, categoria, cantidad, precio_unitario, total, codigo_despacho)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(codigo) DO NOTHING
`);
const listar = db.prepare('SELECT * FROM pedidos ORDER BY rowid DESC');

export function guardarPedido(pedido) {
  const resultado = insertar.run(
    pedido.codigo,
    pedido.cliente,
    pedido.categoria,
    pedido.cantidad,
    pedido.precio_unitario,
    pedido.total,
    pedido.codigo_despacho,
  );
  return resultado.changes > 0;
}

export function listarPedidos() {
  return listar.all();
}

