import { createServer } from 'node:http';
import { controlarPedidos } from './controlador.js';

const servidor = createServer(controlarPedidos);
const puerto = Number(process.env.PORT ?? 3000);

servidor.listen(puerto, '127.0.0.1', () => {
  console.log(`API de pedidos en http://127.0.0.1:${servidor.address().port}`);
});
