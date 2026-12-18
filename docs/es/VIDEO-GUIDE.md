# Guía de videos

[English](../en/VIDEO-GUIDE.md) · **Español**

Cómo se planean, se graban y se publican los videos de Tenshi. Los videos aún no existen: esta guía es el plan, hecho a
partir de lo que el software ya hace. Cada video sale de una página de la documentación, muestra la app real y enlaza
de vuelta a esa página.

## Las reglas

1. **Primero la documentación.** Un video explica una página que ya existe en `docs/en` del Backend o del Frontend. Si
   la página está mal, corrígela primero y después graba.
2. **Solo lo que funciona hoy.** Graba la app real en la versión publicada. Una función que todavía se está
   construyendo se muestra con su estado («Fase 3, por terminar»), nunca como terminada.
3. **Nada privado en pantalla.** Una base de datos de demostración limpia con empresas y usuarios de prueba, un perfil
   del navegador sin tus cuentas, sin correos reales, sin claves, sin archivos `.env`, sin rutas de tu computadora.
   Los pagos van en el sandbox.
4. **Una idea por video.** Si un video necesita dos ideas, son dos videos.
5. **Primero en inglés, después en español.** Cada video se graba en inglés y luego en español (o se dobla), con
   subtítulos en los dos. Los títulos siguen la documentación: el inglés es el maestro y el español, el espejo.
6. **Cada video dice su versión.** El primer cuadro y la descripción dicen «Tenshi 2.1». Cuando una función cambia, su
   página marca el video como «grabado en 2.1» hasta que se grabe de nuevo.

## Las series

| Serie | Formato | Duración | Cuándo |
| --- | --- | --- | --- |
| 1. El recorrido | 16:9 | 10 min | Cuando se cierre la fase 3 |
| 2. El curso | 16:9 | 8 a 15 min cada una, 10 lecciones | Ya: el backend 2.1 está publicado |
| 3. Construir y vender | 16:9 | 10 a 15 min cada uno, 6 episodios | Después de la fase 3; el último después de la fase 4 |
| 4. La app, pantalla por pantalla | 16:9 | 3 a 6 min cada uno | Cada pantalla cuando se cierre su fase |
| 5. Tres maneras | 16:9 | 2 a 4 min cada uno | Cuando sea, uno por skill |
| 6. Shorts | 9:16 | 30 a 60 s | Cuando sea, recortados de las otras series |
| 7. Novedades | 16:9 | 3 a 8 min | Con cada versión, a partir del changelog |

### 1. El recorrido: «Tenshi en 10 minutos»

El video de la página de inicio. Responde «qué es esto y por qué me importa» a alguien que nunca oyó de Tenshi.

| Capítulo | Tiempo | Qué muestras | Fuente |
| --- | --- | --- | --- |
| 01 Qué es Tenshi y qué ya hace | 0:00 | La tabla de módulos y después la app con la sesión iniciada | `README.md` del Backend |
| 02 La forma de tu SaaS | 1:30 | Personal, Equipo, Agencia, Marcas, con un ejemplo de cada una | `docs/en/SAAS-MODELS.md` del Backend |
| 03 Planes, precios y pagos | 3:00 | Un archivo de planes aplicado, la pantalla de planes, un cobro en el sandbox | `docs/en/BUILD-AND-SELL.md`, `plans-and-prices.md` y `checkout.md` del Frontend |
| 04 IA con créditos, sin perder dinero | 5:00 | El chat sobre un archivo de la empresa con citas, la billetera de créditos, la regla de margen | `ai.md`, `credits.md` y `ai-usage.md` del Frontend |
| 05 Comandos, prompts y agentes | 7:00 | La misma tarea con un comando, con `/tenshi-init` y con `tenshi-advisor` | `docs/en/SKILLS.md` del Backend |
| 06 Salir a producción | 8:30 | La configuración de producción, el chequeo de salud, a dónde ir después | `docs/en/DEPLOYMENT.md` del Backend |

### 2. El curso: «De cero a senior en diez lecciones»

La página Learn. Una lección por cada paso de la ruta de aprendizaje del backend (`docs/en/LEARNING-PATH.md`). Todas
las lecciones tienen la misma forma:

1. **La pregunta** (30 s): lo que responde la lección, dicho en una frase.
2. **La guía** (3 a 6 min): la página de la documentación en pantalla, con el diagrama o la tabla que lo explica.
3. **Las pruebas** (3 a 5 min): abre los archivos de prueba de la lección, córrelos y lee un caso en voz alta.
4. **Ya puedes explicar** (1 min): la frase que quien mira ya puede decir en una entrevista.

| Lección | Pruebas en pantalla |
| --- | --- |
| 1 Capas y una petición de punta a punta | `AuthAndCrud.e2e.test.ts`, `GenericController.test.ts` |
| 2 Módulos y el generador | `ModuleGenerator.e2e.test.ts`, `SpecGenerator.e2e.test.ts` |
| 3 Autenticación, roles y permisos | `RbacSessions.e2e.test.ts`, `TwoFactor.e2e.test.ts` |
| 4 Transacciones y concurrencia | `Transactions.test.ts`, `TransactionScope.test.ts` |
| 5 Multiempresa | `Organizations.e2e.test.ts`, `Tenancy.test.ts` |
| 6 Pagos y conciliación | `Payments.e2e.test.ts`, `BillingPlans.e2e.test.ts` |
| 7 Caché | `Cache.e2e.test.ts`, `Cache.test.ts` |
| 8 Colas y agentes | `JobQueue.test.ts`, `AgentRuns.e2e.test.ts` |
| 9 RAG y embeddings | `Rag.e2e.test.ts`, `Embeddings.e2e.test.ts` |
| 10 Barandas, MCP y evaluaciones | `OwaspLlmTop10.test.ts`, `Mcp.e2e.test.ts` |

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
2. **Escribe el guion.** Usa los títulos de la misma página como capítulos. Frases cortas, las palabras de la
   documentación, un ejemplo.
3. **Prepara la demostración.** Una instalación limpia con datos de prueba, la app a 1920×1080, el zoom del navegador
   al 125 %, el tema oscuro salvo que el video sea sobre el claro, las notificaciones apagadas.
4. **Graba.** Pantalla y voz por separado, para poder corregir la voz sin grabar de nuevo. Graba la versión en
   español con el mismo guion, traducido.
5. **Edita.** Corta las esperas, acerca la imagen donde debe ir la vista, agrega los títulos de los capítulos y los
   subtítulos en inglés y en español.
6. **Revisa antes de publicar.** Sin secretos, sin correos reales, sin rutas, sin cuentas personales; la versión en
   pantalla es la publicada; cada comando que aparece existe en la documentación.
7. **Publica.** Título, descripción y capítulos con las plantillas de abajo. Después agrega el video a su página de la
   documentación.

## Títulos y descripciones

- **Título:** `<Lo que vas a hacer> | Tenshi <versión>`. Ejemplo: «Planes, precios y cupones en un solo archivo |
  Tenshi 2.1».
- **Descripción:** una frase sobre lo que muestra el video, el enlace a la página de la documentación, el enlace al
  repositorio, los capítulos con sus tiempos y la versión.
- **Miniatura:** el fondo oscuro, el diamante con su brillo azul, cuatro palabras como máximo en la letra de títulos,
  una palabra en rosado.

## Dónde aparece cada video en el sitio

- **Inicio:** el recorrido.
- **Learn:** el curso, con el avance de cada visitante guardado en su navegador.
- **Páginas de la documentación:** la tarjeta del video arriba de su página y las pestañas «Comando / Prompt /
  Agente».
- **Changelog:** el video de novedades de cada versión.

Una página de la documentación nombra su video en su encabezado (`video:` con el enlace y la versión en que se grabó),
para que el sitio muestre «grabado en 2.1» cuando la página es más nueva que el video.
