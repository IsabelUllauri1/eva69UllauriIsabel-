
## Ejecutar

Abrir dos terminales.

En la primera inicia la API:

```powershell
cd backend
npm.cmd start
```

En la segunda inicia Angular:

```powershell
cd proyecto
npm.cmd start
```

Abrir http://localhost:4200. La API escucha en el puerto 3000 y Angular redirige las llamadas a /pedidos.

SQLite crea backend/pedidos.sqlite al iniciar la API.

