# Binder Web

Sitio web comercial de Binder construido con React, TypeScript y Vite. La app funciona como React SPA en navegador, pero el build genera HTML SEO estatico para las rutas publicas principales en Vercel. Cubre landing principal, paginas comerciales, casos de uso, prensa, diagnostico Legal Ops, formularios de captacion y paginas legales.

## Stack

- React 18
- TypeScript
- Vite 5
- React Router DOM 7
- react-helmet-async
- ESLint
- Generacion post-build de HTML SEO por ruta conocida

## Comandos

El proyecto usa `pnpm` como gestor de paquetes. No usar `npm install` para evitar recrear `package-lock.json` y mezclar lockfiles.

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm check:site
pnpm preview
```

`pnpm build` ejecuta TypeScript, Vite y `scripts/generate-seo-html.mjs`. Ese script crea archivos como `dist/prensa/index.html`, `dist/casos-uso/clm/index.html` y `dist/404.html` con title, description, canonical, Open Graph, Twitter Card, JSON-LD y contenido fallback crawlable.

## SEO e indexabilidad

- Las rutas comerciales, casos de uso, prensa y legales tienen canonical propio y metadata dedicada.
- Las historias de prensa se publican como paginas indexables independientes con `Article`, `BreadcrumbList`, Open Graph y Twitter Card.
- El origen canónico es `https://www.binder.la`. El generador publica el sitemap con las páginas indexables de `src/config/seo-routes.json`. Los enlaces anteriores se resuelven en `vercel.json` y en el router de React.
- La confirmación `/gracias` y la página de error `404.html` llevan `noindex`. Las páginas retiradas sin reemplazo devuelven 404. El enlace del webinar finalizado devuelve 410 mediante `middleware.js` en Vercel.
- La navegación en portada usa `#porquebinder`, `#funcionalidades`, `#soluciones` y `#contacto`. El enlace anterior `#apps` sigue llevando a Soluciones. Los enlaces antiguos a `#soluciones` ahora muestran las cuatro soluciones.
- Si el dominio raíz tiene una redirección configurada en el panel de Vercel, comprobar que sea permanente y conserve la ruta y los parámetros. Si se cambia de alojamiento, hay que reproducir estas reglas de servidor y el código HTTP de las páginas de error.

## Variables de entorno

Las variables se configuran en Vercel como Environment Variables. Los webhooks estan documentados en [WEBHOOKS.md](WEBHOOKS.md).

```env
VITE_BUBBLE_WEBHOOK_URL=
VITE_WEBHOOK_URL=

VITE_GA_MEASUREMENT_ID=
VITE_GOOGLE_ADS_ID=
VITE_LINKEDIN_PARTNER_ID=
```

`VITE_BUBBLE_WEBHOOK_URL` apunta a un unico Backend Workflow de Bubble. Cada formulario envia un campo `origen` para que Bubble identifique el registro.
`VITE_WEBHOOK_URL` es opcional y sirve para duplicar envios hacia un webhook de prueba de forma independiente al webhook principal.

## Vistas y rutas

| Ruta | Vista | Descripcion resumida |
| --- | --- | --- |
| `/` | Landing principal | Home comercial con propuesta de valor, razones para usar Binder, soluciones, apps y formulario de contacto. |
| `/porquebinder` | Redirect | Redirección permanente a `/#porquebinder`. |
| `/sobrebinder` | Sobre Binder | Presentacion de la empresa, enfoque, mision y vision de producto. |
| `/funcionalidades` | Redirect | Redirección permanente a `/soluciones`. |
| `/soluciones` | Soluciones | Casos de uso para Deals, Cases, Archive y Tally con acceso al formulario de demo. |
| `/prensa` | Prensa | Índice de historias y cobertura de medios sobre Binder. |
| `/prensa/:slug` | Historia de prensa | Página individual indexable para cada cobertura o investigación. |
| `/gracias` | Gracias | Confirmacion posterior a formularios que usa datos guardados en `sessionStorage`. |
| `/diagnostico-legal-ops-formulario-inicio` | Diagnostico Legal Ops | Gate de lead, quiz de madurez, resultado por nivel y envio a Bubble. |
| `/diagnostico-legal-ops` | Redirect | Redirige a `/diagnostico-legal-ops-formulario-inicio`. |
| `/casos-uso/clm` | CLM con IA | Landing de gestion de contratos: ciclo de vida contractual, automatizacion, trazabilidad e IA. |
| `/casos-uso/gestion-procesos` | Gestion de procesos legales | Landing para procesos judiciales/administrativos, expedientes, oficios y control operativo. |
| `/casos-uso/expediente-digital` | Expediente digital | Landing para mesa de partes online, expediente digital y trazabilidad documental. |
| `/casos-uso/gestion-tiempo-facturacion` | Gestion de tiempo y facturacion | Landing Tally para estudios legales: registro de horas, tarifas, facturacion, cobranza, gastos y visibilidad de rentabilidad. |
| `/cases` | Redirect | Redirige a `/casos-uso/gestion-procesos`. |
| `/legal/privacidad` | Politica de privacidad | Pagina legal de privacidad. |
| `/legal/cookies` | Politica de cookies | Pagina legal de cookies alineada con consentimiento de tracking. |
| `/legal/terminos` | Terminos y condiciones | Pagina legal de terminos de uso. |
| `/legal/aviso` | Aviso legal | Pagina de aviso legal. |
| `/legal/seguridad` | Seguridad de datos | Pagina de seguridad y cumplimiento. |
| `/legal/reclamaciones` | Libro de reclamaciones | Formulario de reclamos/quejas con validacion local y envio dedicado a Bubble. |
| `*` | Página no disponible | Pantalla 404 para rutas no existentes, incluyendo `/contacto`. |

## Recursos fuera de la publicación

La plantilla de testimonios se conserva en `src/pages/TestimoniosPage.tsx`. El webinar se conserva en `src/pages/eventos/`, `src/content/eventos.ts` y `templates/webinar/imgs-webinar/`. El router y el generador no publican estas plantillas. Antes de reutilizar un evento, revisar su fecha, el cierre de inscripciones, los permisos de imagen, el consentimiento para analítica y los recursos que necesita la nueva página.

Los documentos internos quedan fuera del proyecto web. No añadirlos al directorio `public` ni importarlos desde el código del cliente.

## Formularios

Todos los formularios usan `VITE_BUBBLE_WEBHOOK_URL`. Bubble distingue cada origen por el campo `origen` y los datos se envian con claves genericas (`textoExtraXX`, `numeroExtraXX`, etc.) documentadas en [WEBHOOKS.md](WEBHOOKS.md). El diagnostico Legal Ops envia dos llamados: uno al completar los datos iniciales y otro al presionar `Ver mi diagnóstico`.

| Formulario | Ubicacion | Identificador enviado |
| --- | --- | --- |
| Contacto home | `src/components/sections/Contact.tsx` + `src/shared/forms/lead-capture/LeadCaptureSection.tsx` | `origen: "formulario-contacto"` |
| Caso de uso Gestion de Procesos | `CasesContact` + `LeadCaptureSection` | `origen: "formulario-caso-procesos"` |
| Caso de uso CLM | `DealsContact` + `LeadCaptureSection` | `origen: "formulario-caso-clm"` |
| Caso de uso Expediente Digital | `ExpedienteContact` + `LeadCaptureSection` | `origen: "formulario-caso-expediente"` |
| Caso de uso Gestion de Tiempo y Facturacion | `LeadCaptureSection` | `origen: "formulario-caso-tally"` |
| Diagnostico Legal Ops - inicio | `src/pages/DiagnosticoLegalOpsPageGateStart.tsx` | `origen: "Diagnóstico-inicio"` |
| Diagnostico Legal Ops - resultado final | `src/pages/DiagnosticoLegalOpsPageGateStart.tsx` | `origen: "diagnostico-legal-ops"` |
| Libro de reclamaciones | `src/pages/legal/ReclamacionesPage.tsx` | `origen: "libro-reclamaciones"` |

## Estructura principal

```text
src/
  app/
    App.tsx                       # Entrada de app
    AppLayout.tsx                 # Layout global: nav, footer, tracking, cookies
    providers.tsx                 # Providers globales
    routes.tsx                    # Mapa de rutas
  components/
    layout/                       # Navegacion, SEO global, tracking, paginas internas
    sections/                     # Secciones compartidas de home y wrappers visuales transversales
    ui/                           # UI transversal: botones, cookies, backgrounds
    seo/                          # PageHead y SchemaMarkup
  config/
    seo-routes.json               # Metadata SEO, sitemap y fallback HTML por ruta
    seo.ts                        # Helpers tipados para consumir metadata SEO
  content/                        # Contenido editable de home, soluciones, eventos, footer, etc.
  context/                        # Theme, background y consentimiento de cookies
  data/                           # Paises y dominios bloqueados
  features/
    casos-uso/                    # Landings CLM, gestion de procesos, expediente digital y Tally
      components/                 # Componentes especificos de casos de uso
      content/                    # Contenido editable de casos de uso
      index.ts                    # API publica del feature
    prensa/                       # Pagina indice, historias, estilos y contenido de prensa
      content/
      index.ts
  hooks/                          # Hooks visuales/transversales
  pages/                          # Paginas por ruta que aun no requieren feature propio
  shared/
    forms/                        # Builders de payload Bubble, validacion y formularios reutilizables
    forms/lead-capture/           # Formulario reusable de leads y payloads
    integrations/bubble/          # Resolucion de webhooks, POST y errores Bubble
    utils/                        # Utilidades compartidas de email y sessionStorage
  tracking/                       # Configuracion y carga runtime de tracking
scripts/
  generate-seo-html.mjs           # HTML SEO estatico post-build para rutas conocidas
```

## Tracking y cookies

- Google Analytics y Google Ads se cargan solo si el usuario acepta cookies analiticas.
- LinkedIn Insight Tag queda inactivo mientras no se publiquen eventos.
- `index.html` no debe inyectar scripts de tracking directamente.
- La configuracion vive en `src/tracking/config.ts` y la carga runtime en `src/tracking/tracking.ts`.

## Contenido editable

- Eventos: `src/content/eventos.ts`.
- Prensa: `src/features/prensa/content/prensa.ts`.
- Home y secciones comerciales: `src/content/home.ts`, `src/content/porquebinder.ts`, `src/content/soluciones.ts`, `src/content/apps.ts`, `src/content/contacto.ts`.
- Casos de uso: `src/features/casos-uso/content/cases.ts`, `src/features/casos-uso/content/deals.ts`, `src/features/casos-uso/content/expedienteDigital.ts`, `src/features/casos-uso/content/tally.ts`.
- Footer: `src/content/footer.ts`.
- SEO y sitemap: `src/config/seo-routes.json`.

## Checklist antes de publicar

```bash
pnpm lint
pnpm build
pnpm check:site
```

La prueba `pnpm check:site` comprueba la carpeta `dist`, las canónicas, la exclusión de material retirado, el sitemap y los destinos de las redirecciones. No envía formularios.

Revisar también

- Variable `VITE_BUBBLE_WEBHOOK_URL` configurada en Vercel.
- Variable opcional `VITE_WEBHOOK_URL` configurada solo si se necesita duplicar envios a un webhook de prueba.
- Formularios probados contra workflows reales de Bubble.
- Consentimiento de cookies validado antes de activar tracking.
- `/legal/reclamaciones` probado en desktop y mobile.
