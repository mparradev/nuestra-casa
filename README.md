# Nuestro pequeño mundo

Una aventura local para explorar una casa, guardar recuerdos y reunirlos en un diario. El proyecto usa React, Phaser 4, TypeScript, Vite y Zustand. Los datos se guardan en el almacenamiento local del navegador; no se envían a un servidor.

## Ejecutar y compilar

```bash
npm install
npm run dev-nolog
npm run build
```

Vite genera los archivos estáticos en `dist`, que se pueden desplegar en Vercel seleccionando Vite como framework y `npm run build` como comando de compilación. No se necesita backend.

## Personalizar

- Edita `src/data/content.ts` para cambiar el título, nombres, introducción, dedicatoria y carta final. En el mismo archivo están las habitaciones y actividades. Cada actividad tiene un identificador único, habitación, posición horizontal, pregunta y propiedad `required`. Las actividades `puzzle` incluyen respuesta y pista; las `letter` se guardan al encontrarlas.
- Para añadir una habitación, agrega una entrada a `rooms`; su posición en la lista determina las conexiones entre puertas. Añade sus actividades con el mismo identificador de habitación. El dibujo de cada escenario y de sus objetos está en `src/game/main.ts`.
- Para reemplazar los gráficos provisionales, carga texturas propias en la escena de Phaser y reemplaza los dibujos generados y la textura `hero`. Conserva el escalado sin suavizado.
- El diario agrupa automáticamente las respuestas por habitación. Sus textos y capítulos se configuran en `src/data/content.ts`, y su presentación está en `src/App.tsx` y `src/styles/app.css`. La opción de impresión del navegador permite guardarlo como PDF e incluye todas las respuestas.
- El guardado se almacena en el dispositivo actual. Reiniciar desde el menú de pausa pide confirmación y elimina el progreso de la aventura.

## Controles

A/D o flechas para caminar, W/arriba/espacio para saltar, E para interactuar y Escape para pausa o cerrar. En pantallas táctiles usa los botones superpuestos; se pueden mantener y combinar.

## Limitaciones actuales

Los gráficos son provisionales generados por código. El ajuste de sonido todavía no reproduce música ni efectos; tampoco hay selección de fotografías. El diario utiliza la impresión del navegador para exportación, en vez de generar el PDF directamente. Las habitaciones usan dibujos simplificados y no incluyen todavía todos los muebles y animaciones previstos.
