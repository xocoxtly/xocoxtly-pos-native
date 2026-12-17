# Xocoxtly POS — versión 1.1 (precompilada)

## Qué cambió en esta versión

Esta versión arregla los dos problemas reportados: lentitud al abrir y "regresar
no actualiza la información de transferencia".

### 1. Velocidad

Antes el navegador descargaba `@babel/standalone` (~2.5 MB) y transpilaba ~860 KB
de JSX **en cada apertura**. Eso tomaba 1–3 s en el Doogee y disparaba el warning
`code generator has deoptimised the styling… exceeds 500KB`.

Ahora el JSX se precompila localmente con esbuild (≈90 ms) y el navegador recibe
JS plano. El tag `<script src=".../@babel/standalone/babel.min.js">` quedó
eliminado.

### 2. Bug "al regresar no se actualiza"

Dos causas concretas y una medida defensiva:

- **Closures de `lastCutTime`** en `MeseroApp` y `CocinaApp`: el `useEffect` con
  deps `[]` capturaba `lastCutTime` al montar, y luego el filtro de "hoy" usaba
  ese valor viejo dentro del callback de `onSnapshot`. Cambié a guardar los docs
  raw y derivar `ordersToday` / `closedToday` con `useMemo`, así siempre se
  recalculan cuando cambia `lastCutTime` o llega un nuevo snapshot.
- **Doble registro de Service Worker**: había dos bloques `<script>` que en
  `window.load` registraban el SW; el segundo desregistraba TODOS y volvía a
  registrar. Ese churn dejaba en estado raro el WebSocket de Firestore. Quedó
  un solo bloque consolidado que también inicializa FCM en orden.
- **Reconexión defensiva**: agregué un handler de `visibilitychange` y `online`
  que llama `db.disableNetwork().then(db.enableNetwork)` cuando la PWA vuelve
  a primer plano. Si Android había suspendido el túnel, esto lo reabre sin
  esperar a que el SDK lo detecte solo.

Otros: eliminé el bloque `<meta>` PWA duplicado y los handlers de
`beforeinstallprompt` duplicados.

## Cómo se construye

```bash
npm install         # instala esbuild
npm run build       # precompila app.jsx → index.html
npm run watch       # rebuild automático al guardar app.jsx
```

El build hace dos cosas:
1. Corre esbuild sobre `app.jsx` (JSX transform + minify, target ES2020).
2. Inyecta el bundle resultante dentro de `index.template.html` reemplazando el
   marcador `<!--APP_BUNDLE-->`. Eso produce `index.html` listo para deploy.

> ⚠️ Nota de implementación: el build usa una función como reemplazo
> (`tpl.replace(marker, () => replacement)`) en vez de un string. Esto es
> obligatorio porque el bundle contiene secuencias `$$` (literal `$` antes de
> interpolaciones de plantilla `${...}`); con un reemplazo string,
> `String.prototype.replace` interpreta `$$` como un escape y colapsa a un solo
> `$`, rompiendo el JS.

## Workflow de deploy (igual que antes)

1. Edita `app.jsx` (o `index.template.html` si quieres tocar el shell HTML).
2. `npm run build`.
3. Verifica localmente: `python3 -m http.server 8080` y abre
   `http://localhost:8080`.
4. `git add -A && git commit -m "..." && git push`.
5. Netlify despliega automáticamente.

Solo `index.html` (más los assets ya existentes) son lo que Netlify sirve;
`app.jsx`, `build.mjs`, `package.json`, `index.template.html` son fuente.
Si prefieres, podés agregarlos al `.gitignore` o a `_redirects` para que no se
sirvan.

## Archivos

| Archivo | Tipo | Notas |
| --- | --- | --- |
| `index.html` | generado | Lo que Netlify sirve. Contiene el bundle inline. |
| `app.jsx` | fuente | Edita aquí. Lo único que cambia entre builds. |
| `index.template.html` | fuente | El shell HTML con `<!--APP_BUNDLE-->`. |
| `build.mjs` | herramienta | Precompila + reensambla. |
| `package.json` | herramienta | Solo dep: esbuild. |
| `service-worker.js` | runtime | Sin cambios respecto a la versión previa. |
| `manifest.json`, `_headers`, `_redirects`, iconos | runtime | Sin cambios. |

## Si algo falla

- **El bundle se ve idéntico en `app.compiled.js` pero el navegador dice
  `SyntaxError`**: revisar que `build.mjs` siga usando reemplazo basado en
  función (`() => replacement`).
- **Los listeners siguen sin reactivarse al regresar**: la reconexión por
  `visibilitychange` requiere que `db` esté inicializado (modo Firebase, no
  modo localStorage). Verificar en consola que aparece "FCM token OK".
- **Doogee se queda en blanco al instalar la PWA**: el SW ya tiene
  `clients.claim()` y borra todos los caches al activar. Si pasa otra vez,
  desinstalar la PWA, borrar datos del navegador, reinstalar.

## Ticket por QR (sitio separado)

Cuando la impresora térmica falla, el cliente recibe su ticket por QR. En el
modal del ticket hay un botón "📱 QR".

IMPORTANTE — arquitectura de seguridad: el visor de tickets vive en un sitio
**separado** (`xocoxtly-tickets.netlify.app`), NO en este dominio. Así un
cliente con un QR nunca puede llegar a la app interna recortando la URL.

- El QR apunta a `https://xocoxtly-tickets.netlify.app/t.html#...`.
- La URL del visor está en la constante `TICKET_VIEWER_BASE` al inicio de
  `app.jsx`. Si el sitio de tickets cambia de nombre, editar SOLO esa línea,
  recompilar y redesplegar.
- Este repo YA NO incluye `t.html` (vive en el repo del sitio de tickets).
- El generador de QR sigue embebido en `index.html` (funciona offline).

Deploy: subir al hosting lo de siempre (index.html, service-worker.js, iconos).
NO hace falta subir t.html aquí.

## Optimización de rendimiento (esta versión)

Cuatro cambios que atacan el arranque lento y la degradación progresiva.

### 1. Logo como archivo externo
El logo iba embebido en base64 **cinco veces** (dos imágenes distintas, 599 KB
de los 879 KB de `app.jsx`). Ahora es un solo archivo, `logo_oficial.jpeg`, en la
raíz del sitio. En el código la ruta vive en la constante `LOGO_URL` al inicio de
`app.jsx` — si el archivo cambia de nombre, edita SOLO esa línea.

Para los PDF, jsPDF necesita los bytes de la imagen y no una URL, así que
`getLogoDataUrl()` la descarga una vez por sesión y la memoriza. El service
worker la sirve desde caché, así que en la práctica es una lectura de disco.

Resultado: `index.html` pasó de **819 KB a ~230 KB** (minificado con esbuild).

### 2. Consultas acotadas a la jornada
La consulta de Cocina no tenía cota inferior. Como `done` y `cancelled` son
estados terminales, descargaba **todos los productos vendidos desde el inicio del
POS** para mostrar los ~30 de la jornada. Por eso la pantalla se degradaba mes a
mes. Ahora todas las consultas de operación arrancan en `jornadaStart()`:

| Rol | Colección | Antes | Ahora |
|---|---|---|---|
| Cocina | `order_items` | todo el histórico | desde el último corte |
| Cocina | `merma` | toda la colección | desde el último corte |
| Asesor | `merma` | toda la colección | desde el último corte |
| Repartidor | `orders` (domicilio) | todos los domicilios | desde el último corte |

`jornadaStart()` espeja exactamente la lógica de `isAfterCut()`: si hay corte
registrado la jornada arranca ahí; si nunca hubo corte, a las 00:00 de hoy. Lo
que se ve en pantalla no cambia.

**Índice de Firestore:** la consulta de Cocina usa el compuesto
`order_items (status ASC, addedAt ASC)` — el mismo que ya requería el `orderBy`
anterior, así que debería existir. Si no, hay un *fallback* que filtra solo por
fecha (índice de campo simple, automático) y descarta `cart` en memoria: sigue
acotado y no requiere índice nuevo.

### 3. Caché real (service worker v7 + persistencia de Firestore)
El service worker v6 borraba todos los cachés en cada `activate` y no
interceptaba `fetch` (*"always load fresh from network"*). Cada apertura
re-descargaba el bundle más ~500 KB de librerías de CDN. En v7:

- `index.html` → **network-first**: un deploy nuevo se ve al instante; si no hay
  señal, sirve la última copia.
- Logo, iconos, `manifest.json` → **cache-first** con revalidación silenciosa.
- React, Firebase y jsPDF (CDN) → **cache-first**; las URLs traen versión, son
  inmutables.
- Firestore y las APIs de Firebase → **sin interceptar** (son streams de larga vida).

Además se activó `enablePersistence({synchronizeTabs:true})`: al reconectar,
Firestore pide solo el delta en vez de re-descargar la consulta completa.

### 4. Memoización en Cocina
`todayItems` se recreaba en cada render (incluido el tick de 30 s), lo que
invalidaba los `useMemo` de `visible` y `byOrder` y obligaba a recorrer el
arreglo ~20 veces por render. Ahora `todayItems`, `counts`, `orderCounts`,
`activeItems` y `mermaToday` están memoizados, y los contadores se calculan en
una sola pasada.

### Qué desplegar

Al hosting suben: `index.html`, `service-worker.js`, `logo_oficial.jpeg` y los
iconos. **`logo_oficial.jpeg` va en la raíz del sitio**, al lado de `index.html`.

## Cambios de menú, cocina y ticket (esta versión)

### 1. Aguas de ½L movidas a Bebidas Frías
`Agua de Fruta ½L` y `Agua del Día ½L` salieron de **Cóctel de Fruta** y ahora
viven en **Bebidas Frías**, cada una junto a su versión de 1 L.

Conservan sus ids originales (`fr07` y `fr08`) **a propósito**: `order_items`
guarda `itemId`, y mantenerlos evita romper la resolución de categoría de los
pedidos ya registrados. Los precios no cambiaron ($25 y $20).

### 2. Detalle del producto en Cocina
Al tocar cualquier tarjeta de producto se abre una vista ampliada con el nombre
en grande y, destacadas, las indicaciones que dejó el asesor gastronómico
(notas y extras con su cantidad). Pensado para leerse a distancia desde la barra.

El botón de acción (Tomar / Listo) sigue funcionando desde la tarjeta —lleva
`stopPropagation` para no abrir el modal— y se repite dentro de la vista
ampliada. El producto mostrado se relee en vivo, así que si otro cocinero lo
toma mientras está abierto, el estado se actualiza solo.

### 3. Cocineros con categorías restringidas
Nuevo campo opcional en `USERS`:

```js
{id:'roman', ..., roles:['repartidor','cocina'], cocinaCats:['jugos','beb_frias']}
```

`cocinaCats` son ids de categoría del `MENU`. Si el usuario lo tiene, la
pantalla de Cocina solo le muestra esos productos —incluidos contadores, tabs,
merma y avisos de cancelados— y aparece un banner indicando que la vista está
filtrada. **Omitir el campo = ve todo**, que es como siguen los demás cocineros.

La categoría se resuelve con `itemCatId()`, que consulta el `MENU` actual por
`itemId` y solo cae al campo `category` guardado si no hay coincidencia. Gracias
a eso, un pedido tomado *antes* de mover las aguas de ½L ya aparece en la
categoría nueva.

### 4. Separación entre productos en el ticket
Cada producto se envuelve en `.item-block`, con margen y una línea punteada
superior. Antes las líneas se encimaban y no se distinguía dónde terminaba un
producto y empezaba el siguiente. El primer bloque no lleva línea ni margen.

## Edición de productos, hora de entrega y avisos sonoros (esta versión)

### Producto editable
Antes, si el cliente pedía un ajuste había que cancelar el producto y volver a
capturarlo desde el menú. Ahora cada producto del pedido tiene un botón ✏️ que
abre un panel para corregir:

- las instrucciones para cocina,
- los ingredientes extra (nombre, poco/mucho y costo),
- en productos libres, también el nombre y el precio base.

El precio se recalcula solo (`base + suma de extras`) y el panel muestra el
precio anterior para comparar. `orders.total` no se toca: se recalcula al
cerrar la cuenta, como siempre.

Se puede editar en cualquier momento mientras el pedido esté abierto. Si el
producto **ya se envió a cocina**, se marca con `edited:true` y aparece la
etiqueta **✏️ Modificado** tanto en la lista del asesor como en la pantalla de
cocina. Si además ya está en preparación, el panel avisa que cocina lo empezó.

Nota deliberada: editar un producto ya marcado como listo **no** lo regresa a
pendiente. La etiqueta avisa del cambio y la decisión queda en manos de cocina.

### Hora de entrega y nota del pedido
Dos campos nuevos a nivel de pedido:

- `deliveryTime` — texto `'HH:MM'` en 24 h. Se guarda como texto a propósito:
  es la hora del día en curso, sin zonas horarias ni fechas de por medio.
- `orderNote` — nota general que aplica a todo el pedido.

Se capturan al crear la orden (ambos opcionales) y se editan después desde el
detalle del pedido. La etiqueta `<EntregaBadge>` cambia de color según urgencia:
azul con holgura, ámbar a 15 minutos o menos, rojo si ya venció.

Se ven en la lista del asesor, en el detalle del pedido, en la cabecera de cada
pedido en cocina y en la vista ampliada del producto. Cocina los hereda vía
`ordersMap`, porque viven en el pedido y no en el producto.

### Tres avisos sonoros distintos
Sintetizados con WebAudio, sin archivos que descargar:

| Rol | Cuándo suena | Sonido |
|---|---|---|
| Cocina | Entra un producto nuevo a la cola | Doble golpe grave, onda cuadrada (523→392 Hz, ×2) |
| Asesor | Cocina terminó un pedido suyo | Campanilla ding-dong descendente (1318→988 Hz) |
| Repartidor | Hay pedido listo para entregar | Tríada ascendente (880→1100→1320 Hz) — sin cambios |

El del repartidor se dejó igual a propósito, para no reeducar a quien ya lo
tiene identificado. Los otros dos se diseñaron para contrastar: timbre áspero y
grave para cocina (corta el ruido), campanilla descendente para el asesor (no se
confunde con la tríada ascendente del repartidor).

Dos detalles de implementación:

- **Desbloqueo de audio**: los navegadores móviles mantienen el `AudioContext`
  suspendido hasta que hay un gesto del usuario. Se añadió un listener que lo
  activa al primer toque; sin esto los avisos quedaban mudos en Android.
- **Línea base**: al abrir la pantalla, lo que ya estaba en cola no suena. Solo
  suenan las novedades reales.

El asesor **solo escucha sus propios pedidos** (filtro por `waiterName`). Si se
prefiere que escuche los de todos, se quita ese filtro del `useEffect`
correspondiente en `MeseroApp`.

## Pedidos en línea (app de clientes)

El POS ahora recibe pedidos de la app `xocoxtly-customer`:

- **Asesor → botón 🌐** en "Mis Pedidos" (y aviso rojo con sonido cuando llega uno nuevo).
  Ahí se acepta con tiempo estimado, costo de envío e IVA, o se rechaza con un motivo.
  Al aceptar se crea la orden normal (`Dom. App XXXX` / `Mostr. App XXXX`) con sus
  productos directo a cocina, **repreciados con el `MENU` de este archivo**.
- **Pestaña "Tienda y agotados":** pausar/activar pedidos en línea, horario, WhatsApp,
  datos de transferencia, aviso y productos agotados.
- **`OnlineOrderSync`** (montado en todos los roles con sesión) refleja en
  `online_orders.status` el avance real: cocina → listo → repartidor → entregado/cerrado.
- Colecciones nuevas: `online_orders`, `config/online_store`. Solo con Firebase.

Si cambias el `MENU`, corre `npm run sync-menu` en el repo de clientes para que vean
los mismos productos y precios.

## Proyecto de Firebase

- Proyecto: `xocoxtly-pos-00` (configuración en `FB_CFG`, `app.jsx`).
- Reglas: `firestore.rules` (publicar en Firebase Console → Firestore → Reglas).
- Pendiente: llave VAPID nueva para notificaciones push (`app.jsx` → `saveFCMToken` e `index.template.html`).
- Temporal: horario de pedidos en línea 00:00–23:59 (buscar `TEMPORAL PRUEBAS`).
