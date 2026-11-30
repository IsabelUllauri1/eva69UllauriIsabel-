import { guardarPedido, listarPedidos } from './repositorio.js';

export { listarPedidos as consultarPedidos };

function errorPedido(mensaje, estado = 400) {
  const error = new Error(mensaje);
  error.estado = estado;
  return error;
}

export function registrarPedido(datos) {
  if (!datos || typeof datos !== 'object') {
    throw errorPedido('Ingresa los datos del pedido.');
  }

  const { codigo, cantidad, precio_unitario } = datos;
  const letrasCodigo = typeof codigo === 'string' ? Array.from(codigo) : [];
  if (letrasCodigo[3] !== '-') {
    throw errorPedido('El codigo debe tener un guion en la cuarta posicion.');
  }
  const cliente = typeof datos.cliente === 'string' ? datos.cliente.trim() : '';
  const categoria = typeof datos.categoria === 'string' ? datos.categoria.trim() : '';
  if (!cliente || !categoria) {
    throw errorPedido('Ingresa el cliente y la categoria.');
  }
  if (!Number.isSafeInteger(cantidad) || cantidad <= 0) {
    throw errorPedido('La cantidad debe ser un entero mayor que cero.');
  }
  if (!Number.isFinite(precio_unitario) || precio_unitario < 0) {
    throw errorPedido('El precio unitario debe ser un numero no negativo.');
  }

  let total = cantidad * precio_unitario;
  if (!Number.isFinite(total)) {
    throw errorPedido('El valor del pedido es demasiado grande.');
  }
  if (cantidad > 10) {
    total -= total * 0.10;
  }
  const primeraLetra = categoria[0].toLowerCase();
  if ('aeiouáéíóúü'.includes(primeraLetra)) {
    total -= 15;
  }
  total = Math.max(0, total);
  total = Number((total + Number.EPSILON).toFixed(2));

  const prefijo = letrasCodigo.slice(0, 3).join('');
  const largoCliente = Array.from(cliente).length;
  const ultimoDigito = cantidad % 10;
  const codigo_despacho = `${prefijo}${largoCliente}${ultimoDigito}`;
  const pedido = { codigo, cliente, categoria, cantidad, precio_unitario, total, codigo_despacho };

  if (!guardarPedido(pedido)) {
    throw errorPedido('Ya existe un pedido con ese codigo.', 409);
  }
  return pedido;
}


