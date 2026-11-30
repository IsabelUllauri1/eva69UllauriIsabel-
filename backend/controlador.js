import { consultarPedidos, registrarPedido } from './servicio.js';

function responder(res, estado, datos) {
  res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(datos));
}

export async function controlarPedidos(req, res) {
  if (req.url !== '/pedidos') {
    responder(res, 404, { error: 'Ruta no encontrada.' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    responder(res, 405, { error: 'Metodo no permitido.' });
    return;
  }

  try {
    if (req.method === 'GET') {
      const pedidos = consultarPedidos();
      responder(res, 200, pedidos);
      return;
    }

    let cuerpo = '';
    req.setEncoding('utf8');
    for await (const parte of req) {
      cuerpo += parte;
      if (cuerpo.length > 16_384) {
        responder(res, 413, { error: 'El pedido es demasiado grande.' });
        return;
      }
    }
    let datos;
    try {
      datos = JSON.parse(cuerpo);
    } catch {
      responder(res, 400, { error: 'El JSON no es valido.' });
      return;
    }

    const pedido = registrarPedido(datos);
    responder(res, 201, pedido);
  } catch (error) {
    if (error.estado) {
      responder(res, error.estado, { error: error.message });
      return;
    }
    console.error(error);
    responder(res, 500, { error: 'No se pudo completar la operacion.' });
  }
}
