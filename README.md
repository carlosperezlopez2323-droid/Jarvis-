# J.A.R.V.I.S. 2.0 — revisión visual y diagnóstico

## Cambios
- Interfaz renovada con paneles, tarjetas, espaciado y colores mejorados.
- Diseño adaptable a móvil, tableta y PC.
- Detección aproximada del dispositivo a partir de información del navegador.
- Etiquetas corregidas: memoria estimada del navegador y almacenamiento usado por esta aplicación.
- Caché PWA actualizada a v2.

## Probar en Linux Mint
En una terminal dentro de esta carpeta ejecuta:
```bash
python3 -m http.server 8000
```
Abre `http://localhost:8000`. Detén el servidor con Ctrl+C.

## Límites
Los navegadores Android no exponen de forma fiable RAM física, CPU, temperatura ni almacenamiento total. La identificación del modelo depende del identificador que comparta el navegador y puede no estar disponible. Gemini necesita Internet y una clave API. La clave guardada en Ajustes queda en localStorage: no publiques claves reales ni las incluyas en un repositorio público. La caché PWA guarda la interfaz, no Gemini ni una IA offline. La voz depende del navegador y puede necesitar Internet.

El HTML, CSS y JavaScript permanecen juntos en `index.html` para preservar el funcionamiento del proyecto original; la separación modular se hará después de probar esta revisión.

## Indicador de conexión y voz
- El reactor se ilumina azul cuando el navegador detecta conexión y rojo cuando detecta que está sin conexión.
- La voz automática intenta elegir una voz española que parezca masculina por su nombre. Si el teléfono/navegador no ofrece ninguna, puede usar otra voz disponible.
- Para elegir manualmente, abre Ajustes > Voz. La lista solo muestra las voces instaladas/disponibles en el navegador.
- Android controla las voces instaladas desde sus ajustes de texto a voz; la web no puede convertir por sí sola una voz femenina en masculina.

## Cambios v2.1
- Service worker: ahora «red primero» para index.html, así las actualizaciones llegan sin borrar la caché. Caché `jarvis-2-1-v3`.
- Recordatorios: ya no se vuelven a anunciar cada vez que abres la app; la lista no se reconstruye cada 6 s; soportan «a las 6 de la tarde»; se avisa en el chat en vez de `alert()`.
- Eliminado código muerto (Ollama, historial) y texto residual de la versión servidor (`.env`, `USE_HTTPS`).
- Voz: protecciones cuando `speechSynthesis` no existe; el comando «la hora» ya no se activa con frases que solo la mencionan.
- Accesibilidad: el reactor funciona con teclado (Enter/Espacio), foco visible.
- Manifest: `id`, categorías e icono `maskable`. El chat limita los mensajes en pantalla a 60.

## Cambios v2.2 — interfaz limpia
- La pantalla principal muestra solo el reactor, la hora/estado y un subtítulo con la última frase.
- **Toca el reactor** para ver las opciones: Hablar, Chat, Recordatorios, Protocolos, Sistema y Ajustes. Cada una abre un panel desde abajo (se cierra con ✕, tocando fuera o con Escape).
- **Mantén pulsado el reactor** (0,6 s) para hablar directamente.
- El diagnóstico solo se actualiza mientras su panel está abierto (ahorra batería).

## Cambios v2.3 — Claude en lugar de Gemini
- El cerebro ahora es la API de Anthropic (`https://api.anthropic.com/v1/messages`). Modelo por defecto: `claude-haiku-5-5` (rápido y barato para voz). En Ajustes puedes poner `claude-sonnet-5-5` o `claude-opus-5-5`.
- Necesitas una clave `sk-ant-…` de **console.anthropic.com** (la API se factura aparte de una suscripción a Claude.ai). Pon un límite de gasto en la consola.
- Claude no guarda la conversación en el servidor: la app envía las últimas 20 mensajes en cada petición (se guardan en el teléfono; «Nueva conversación» las borra).
- Las claves de Gemini guardadas antes se eliminan al abrir la app.

## Cambios v2.4 — nuevo diseño
- Reactor rediseñado (anillo de segmentos con etiquetas, aros que giran, triángulo central). Cambia de color según el estado: azul en espera, verde al escuchar y naranja con chispas al pensar.
- Menú con tarjetas tipo HUD (esquinas cortadas, icono en círculo, información debajo). «Recordatorios» muestra cuántos hay pendientes.
- **Modo Máximo poder** (botón del menú o decir «máximo poder»): pantalla completa con reloj, red, batería real, globo terráqueo, actividad, memoria y núcleos del teléfono, última orden y respuesta. Los datos son los que el navegador permite leer; no hay lectura de CPU real.
