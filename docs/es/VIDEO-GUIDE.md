# Guía de videos

[English](../en/VIDEO-GUIDE.md) · **Español**

Cómo se planean, se hacen y se publican los videos de Tenshi. El recorrido, un SaaS desde cero, el curso, la lección especial
y los clips de la página de inicio ya existen, en inglés y en español. Las demás series son el plan. Cada video sale de una
página de la documentación, muestra la app real y enlaza de vuelta a esa página.

## Las reglas

1. **Primero la documentación.** Un video explica una página que ya existe en `docs/en` del Backend o del Frontend. Si
   la página está mal, corrígela primero y después graba.
2. **Solo lo que funciona hoy.** Graba la app real en la versión publicada. Una función que todavía se está
   construyendo se muestra con su estado («Fase 3, por terminar»), nunca como terminada.
3. **Nada privado en pantalla.** Una base de datos de demostración limpia con empresas y usuarios de prueba, un perfil
   del navegador sin tus cuentas, sin correos reales, sin claves, sin archivos `.env`, sin rutas de tu computadora.
   Los pagos van en el sandbox.
4. **Una idea por video.** Si un video necesita dos ideas, son dos videos.
5. **La misma película en los dos idiomas.** Las palabras, los textos dibujados y las imágenes de la app van en el idioma de
   la voz, con subtítulos en los dos. Los títulos siguen la documentación: el inglés es el maestro y el español, el espejo.
6. **La versión va en la descripción, nunca en la imagen.** Un número en la pantalla hace que el video se vea viejo con
   la siguiente versión, aunque nada de lo que muestra haya cambiado. Cuando algo de lo que muestra sí cambia, su página
   marca el video como «grabado en 2.1» hasta que se grabe de nuevo.

## Las series

| Serie | Formato | Duración | Estado |
| --- | --- | --- | --- |
| 1. El recorrido | 16:9 | 6 min | Hecho |
| Los clips de la página de inicio | 16:9, sin sonido | 10 a 30 s cada uno, 8 clips | Hechos |
| 2. El curso | 16:9 | 2 a 4 min cada una, 10 lecciones | Hecho |
| La lección especial: la seguridad | 16:9 | 5 min | Hecha |
| Crear un SaaS, de principio a fin | 16:9 | 4 min | Hecho |
| La arquitectura | 16:9 | 5 min | Hecho, sin publicar: espera a PostgreSQL y SQL Server |
| 3. Construir y vender | 16:9 | 10 a 15 min cada uno, 6 episodios | Planeado |
| 4. La app, pantalla por pantalla | 16:9 | 3 a 6 min cada uno | Planeado |
| 5. Tres maneras | 16:9 | 2 a 4 min cada uno | Planeado, uno por skill |
| 6. Shorts | 9:16 | 30 a 60 s | Planeado, recortados de las otras series |
| 7. Novedades | 16:9 | 3 a 8 min | Planeado, con cada versión, a partir del changelog |

### 1. El recorrido: «Tenshi en 6 minutos»

El video de la página de inicio. Responde «qué es esto y por qué me importa» a alguien que nunca oyó de Tenshi.

Los tiempos son los de la voz en inglés. Los exactos de las dos están en `src/lib/videos.json`.

| Capítulo | Tiempo | Qué muestras | Fuente |
| --- | --- | --- | --- |
| 01 Qué es Tenshi | 0:00 | Todo lo que un SaaS necesita alrededor de la idea, y qué ya está hecho | `README.md` del Backend |
| 02 La app real | 0:32 | Una empresa, su equipo y sus roles; después tu lado, la plataforma; idiomas y marca | `README.md` del Frontend |
| 03 Quién es tu cliente y quién paga | 1:18 | Una empresa, o una agencia con sus clientes, y a dónde va el dinero | `docs/en/SAAS-MODELS.md` del Backend |
| 04 El dinero | 2:01 | Los planes, lo que puede costar la IA con un ejemplo en números, un pago de prueba, las maneras de cobrar, las métricas | `plans-and-prices.md` y `checkout.md` del Frontend; `docs/en/BUILD-AND-SELL.md` del Backend |
| 05 La IA, sin facturas sorpresa | 3:40 | El chat sobre un archivo de la empresa con su fuente, los créditos, el proveedor que elijas, un agente que pregunta antes | `ai.md`, `credits.md` y `ai-usage.md` del Frontend |
| 06 Tu turno | 4:45 | El plugin, una landing, un módulo con un comando | `docs/en/SKILLS.md` del Backend |
| 07 En línea | 5:35 | Las revisiones antes de salir y a dónde ir después | `docs/en/DEPLOYMENT.md` del Backend |

### 2. El curso: «De cero a senior en diez lecciones»

La página Learn. Una lección por cada paso de la ruta de aprendizaje del backend (`docs/en/LEARNING-PATH.md`). Todas
las lecciones tienen la misma forma:

1. **La pregunta:** la historia de un minuto de un día real, y lo que deja abierto.
2. **El dibujo:** la idea de la guía, pieza por pieza.
3. **El código:** las líneas de Tenshi que lo hacen, con sus nombres técnicos.
4. **La prueba:** un caso de un archivo de prueba real y su corrida real.
5. **Tu turno, y ya puedes explicar:** el comando para correrla, y lo que quien mira ya puede decir en una entrevista.

Una lección es corta a propósito: abre el tema, y la guía y las pruebas de la página hacen el resto.

| Lección | Prueba en pantalla |
| --- | --- |
| 1 Capas y una petición de punta a punta | `test/e2e/AuthAndCrud.e2e.test.ts` |
| 2 Módulos y el generador | `test/e2e/ModuleGenerator.e2e.test.ts` |
| 3 Autenticación, roles y permisos | `test/e2e/RbacSessions.e2e.test.ts` |
| 4 Transacciones y concurrencia | `test/integration/Transactions.test.ts` |
| 5 Multiempresa | `test/e2e/Organizations.e2e.test.ts` |
| 6 Pagos y conciliación | `test/e2e/Payments.e2e.test.ts` |
| 7 Caché | `test/unit/Cache.test.ts` |
| 8 Colas y agentes | `test/integration/JobQueue.test.ts` |
| 9 RAG y embeddings | `test/e2e/Rag.e2e.test.ts` |
| 10 Barandas, MCP y evaluaciones | `test/unit/OwaspLlmTop10.test.ts` |

### La lección especial: «Diez ataques a una app de verdad»

Toda la seguridad en una lección. Huellas, un SaaS de ejemplo para clínicas veterinarias, recibe diez ataques, uno tras otro,
y el video muestra qué responde a cada uno: el middleware, el rate limit, la cuenta que se cierra, las sesiones, los roles, la
empresa de cada consulta, SQL, CORS, la IA y los pagos. Después, qué cambia con varios servidores, la auditoría y los
registros, al publicar, y lo que le toca a quien lo administra. Las respuestas en pantalla son las que dio la app. Sigue
`docs/en/SECURITY.md` del Backend.

### Crear un SaaS, de principio a fin

La misma Huellas, de una carpeta vacía a su primer cliente: la decisión, el proyecto, los datos, las pantallas, la marca, los
planes, la página de presentación y, seis meses después, la IA.

### 3. Construir y vender: un SaaS de cero a la primera venta

Una historia con un solo ejemplo de principio a fin: una app que se vende a panaderías. Cada panadería paga cada mes,
su equipo inicia sesión y la IA responde con sus propios archivos. Sigue `docs/en/BUILD-AND-SELL.md`.

| Episodio | Qué pasa | Skill |
| --- | --- | --- |
| 1 La idea y la forma | Equipo: una cuenta, muchas panaderías | `tenshi-saas-shape` |
| 2 Planes y precios | Planes por puestos, una prueba gratis, un cupón | `tenshi-billing-setup`, `npm run tenshi plans -- apply` |
| 3 Pagos en el sandbox | Un cobro de prueba, una renovación, un reembolso, ningún cobro doble | `tenshi-payments-setup` |
| 4 IA con créditos | El chat sobre los archivos de la panadería, paquetes y tarifas, la regla de margen | `tenshi-ai-setup` |
| 5 Tu propia función | Una spec, el generador, las pruebas | `tenshi-feature`, `tenshi-module` |
| 6 Salir a producción | La configuración de producción, los chequeos y el primer cliente real | `tenshi-verify` (después de la fase 4) |

### 4. La app, pantalla por pantalla

Videos cortos del Frontend, uno por página de la documentación: inicio de sesión con 2FA, la cuenta, usuarios y
roles, las plantillas (`neon`, `halo`, `ink`), empresas y agencias con su marca, planes y precios, el cobro, las
suscripciones, los créditos, los avisos, las métricas del negocio, el chat de IA con fuentes, los prompts, el uso de
la IA, los reportes y las programaciones, y los idiomas. Cada uno muestra la pantalla en el tema oscuro y en el claro,
en escritorio y en un teléfono, y termina en su página de la documentación.

### 5. Tres maneras

Un video por skill, con la misma tarea hecha tres veces: el comando, el prompt en Claude Code y el agente. Son los
videos que van en las pestañas «Comando / Prompt / Agente» de la documentación.

### 6. Shorts

Verticales, de 30 a 60 segundos, un dato sorprendente cada uno, recortados de los videos largos. Ideas:

- La IA que nunca inventa tus precios.
- Nadie puede manejar un rol de su nivel o más arriba.
- Los datos de una empresa nunca llegan a otra: la revisión falla cerrada.
- Ningún cobro doble, aunque el proveedor de pagos avise dos veces.
- Tu documentación, lista para agentes: `llms.txt` y cada página en Markdown.
- Un solo archivo para encender y apagar módulos: `tenshi-config.json`.

### 7. Novedades

Un video por versión, hecho a partir del changelog: qué cambió, qué hacer al actualizar (`tenshi-upgrade`) y una
demostración del cambio más grande.

## Cómo se hace cada video

1. **Elige la página.** Nombra la página de la documentación y la versión. Léela de arriba abajo.
2. **Escribe las palabras**, en los dos idiomas. Frases cortas, un ejemplo con nombre, y la palabra técnica junto a la
   sencilla. Léelas en voz alta antes de seguir.
3. **Prepara la demostración.** La app de la versión publicada, con un mundo de demostración completo para cada idioma:
   empresas, personas, planes, pagos y semanas de uso, con correos que terminan en `.example` o en `example.com`.
4. **La voz.** La tuya, o la de un servicio, nunca la copia de una persona real sin su permiso. Escúchala entera y compárala
   con el guion. El tiempo de cada palabra mueve todo lo que sigue. Si la hizo una máquina, la descripción lo dice.
5. **Las imágenes de la app.** De la app real, al doble de tamaño, para que el texto quede nítido. Antes de guardar una,
   léela: una palabra de prueba, un id, un token, el correo de alguien o un error obligan a hacerla de nuevo.
6. **La película.** Cada pieza entra cuando se dice su palabra y se queda mientras se habla de ella. Las pantallas del
   producto van de frente, enteras y quietas; la cámara se mueve solo entre escenas. Las listas quedan todas a la vez.
7. **Todo dato es real.** Cada comando, respuesta y número en pantalla sale de haberlo corrido.
8. **Míralo.** Mira cada escena, escúchala, lee los subtítulos. Sin destellos, sin nada tapado, sin nada cortado.
9. **Exporta** a 1440p y 60 cuadros por segundo para YouTube, a -14 LUFS, con subtítulos y miniatura.

Los clips de la página de inicio son grabaciones de la app sin sonido, de 3 MB como máximo.

## Títulos y descripciones

- **Título:** `<Lo que vas a hacer> | Tenshi <versión>`. Ejemplo: «Planes, precios y cupones en un solo archivo |
  Tenshi 2.2».
- **Descripción:** una frase sobre lo que muestra el video, el enlace a la página de la documentación, el enlace al
  repositorio, los capítulos con sus tiempos y la versión.
- **Miniatura:** el fondo oscuro, el diamante con su brillo azul, cuatro palabras como máximo en la letra de títulos,
  una palabra en rosado.

## Dónde vive cada video

Los videos se reproducen desde YouTube, dentro de este sitio: un sitio estático tiene un límite de tamaño, y YouTube da a cada
visitante la calidad que aguanta su conexión. No se carga nada de YouTube antes de que el visitante presione reproducir. Para
publicar uno, súbelo y pega su id (el texto después de `watch?v=`) en `src/lib/youtube.json`. Los clips son archivos del sitio.

## Dónde aparece cada video en el sitio

- **Inicio:** el recorrido, con sus capítulos, y los ocho clips de pantallas reales.
- **Learn:** el curso y la lección especial, con el avance de cada visitante guardado en su navegador.
- **Docs, Videos:** Crear un SaaS.
- **Páginas de la documentación:** la tarjeta del video arriba de su página y las pestañas «Comando / Prompt /
  Agente».
- **Changelog:** el video de novedades de cada versión.

Una página de la documentación nombra su video en su encabezado (`video:` con el enlace y la versión en que se grabó),
para que el sitio muestre «grabado en 2.1» cuando la página es más nueva que el video.
