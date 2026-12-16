# Nómina Fácil · Mockup interactivo

Esta copia contiene la interfaz de la demostración en HTML, CSS y JavaScript. Los datos se mantienen en la memoria de la pestaña. Recargar reinicia el escenario. Usa solo datos ficticios. Los roles, el segundo factor, las autorizaciones, los pagos y los cálculos son simulaciones. No hay API ni base de datos.

## Abrir en VS Code desde Fedora

1. Extrae el ZIP. En VS Code selecciona Archivo → Abrir carpeta y elige nomina-facil, donde está package.json.
2. Con Node.js y npm instalados, abre Terminal → Nueva terminal y ejecuta `npm run dev`. No necesitas instalar dependencias.
3. Abre http://127.0.0.1:5173 y deja la terminal activa. Para detener el servidor, usa Ctrl+C. Si el puerto está ocupado, usa `PORT=5174 npm run dev` y abre la dirección que imprime.
4. También puedes pulsar F5 con la configuración «Abrir Nómina Fácil». Usa una sola forma de inicio a la vez.

Si no tienes Node.js, puedes abrir public/index.html directamente en el navegador. Si prefieres instalar Node.js y npm en Fedora, ejecuta `sudo dnf install nodejs npm` en tu terminal y comprueba `node --version` y `npm --version`.

## Editar y probar

- public/index.html contiene la página de entrada.
- public/style.css define los estilos, el diseño móvil y la impresión.
- public/app.js incluye los datos de ejemplo y las pantallas. Busca matrix para el menú por rol, dashboard para el resumen, calc para los montos y review para las aprobaciones.
- public/icons.js contiene los iconos de Lucide. Conserva icons-LICENSE.txt.
- servidor.mjs sirve los archivos locales. No implementa reglas de negocio.

Guarda los cambios y actualiza la pestaña. Ejecuta `npm test` para revisar la sintaxis.

En diciembre de 2026, cambia a Trabajador desde el selector superior. Solicita un cambio en Cuentas bancarias con un número ficticio. En la misma pestaña, cambia a Gerencia y revisa la solicitud de Valentina. En Auditoría busca el registro de la aprobación.

## Publicar como sitio estático

La carpeta public contiene el sitio completo. Para un alojamiento estático, publica su contenido con index.html en la raíz. Por ejemplo, al importar el proyecto en Vercel, elige Other, usa public como directorio de salida y deja vacío el comando de compilación. Revisa quién puede acceder a la demo antes de compartir la URL. El servidor de desarrollo solo escucha en tu computador.
