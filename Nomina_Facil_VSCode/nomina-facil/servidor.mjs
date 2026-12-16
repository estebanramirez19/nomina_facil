// Servidor de desarrollo local sin paquetes externos.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const port = Number(process.env.PORT || 5173);
const files = new Map([
  ['/index.html', 'text/html'],
  ['/icons.js', 'text/javascript'],
  ['/app.js', 'text/javascript'],
  ['/style.css', 'text/css'],
  ['/icons-LICENSE.txt', 'text/plain']
]);

const server = createServer(async (req, res) => {
  const route = req.url.split('?')[0];
  const file = route === '/' ? '/index.html' : route;
  if (!files.has(file)) return res.writeHead(404).end('Archivo no encontrado');
  try {
    const data = await readFile(new URL('./public' + file, import.meta.url));
    res.writeHead(200, {
      'Content-Type': files.get(file) + '; charset=utf-8',
      'Cache-Control': 'no-store'
    }).end(data);
  } catch {
    res.writeHead(500).end('No se pudo leer el archivo.');
  }
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'Puerto ocupado. Prueba PORT=5174 npm run dev' : error.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log('Nómina Fácil en http://127.0.0.1:' + port));
