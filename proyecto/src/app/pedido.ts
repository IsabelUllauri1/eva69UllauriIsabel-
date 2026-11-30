export interface DatosPedido {
  codigo: string;
  cliente: string;
  categoria: string;
  cantidad: number | null;
  precio_unitario: number | null;
}

export interface Pedido extends DatosPedido {
  cantidad: number;
  precio_unitario: number;
  total: number;
  codigo_despacho: string;
}
