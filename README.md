# MG Legales - Abogados Bahía Blanca

Sitio web del estudio de abogados especializado en amparos de salud.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
pnpm install

# Ejecutar en desarrollo
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## 📋 Configuración

### 1. Variables de Entorno

Crear un archivo `.env.local` basado en `.env.local.example`:

```bash
cp .env.local.example .env.local
```

Completar las variables:

- **`NEXT_PUBLIC_GTM_ID`**: ID de Google Tag Manager (ej: `GTM-XXXXXXX`)
- **`NEXT_PUBLIC_FORMSPREE_ID`**: ID del formulario de Formspree (opcional)

### 2. Google Tag Manager (para Google Ads tracking)

1. Crear cuenta en [Google Tag Manager](https://tagmanager.google.com)
2. Crear un nuevo contenedor para el sitio web
3. Copiar el ID del contenedor (GTM-XXXXXXX)
4. Agregar el ID en `.env.local`

Para trackear conversiones de Google Ads:
1. En GTM, ir a **Tags** → **New**
2. Seleccionar **Google Ads Conversion Tracking**
3. Configurar el Conversion ID y Conversion Label de Google Ads
4. Agregar trigger: evento personalizado `form_submit` o `contact_form`

#### Clics de WhatsApp

El sitio emite un evento `whatsapp_click` al activar un enlace de WhatsApp o enviar un formulario válido que abre WhatsApp. El evento incluye `location` (ruta de la página) y `source` (`link` o `form`). Mide aperturas iniciadas desde el sitio. Los mensajes y los datos del formulario se usan solo para abrir WhatsApp.

Para medir la acción en Google Ads, usá una de estas configuraciones.

- **Etiqueta de Google instalada en el sitio.** Creá una acción de conversión web que se active con un clic. Copiá el valor que sigue a `AW-17752138433/` en `send_to`, agregalo en Vercel como `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL` y volvé a desplegar.
- **Google Tag Manager.** Configurá una etiqueta de seguimiento de conversiones de Google Ads con el ID y la etiqueta de la acción. Usá `whatsapp_click` como disparador de evento personalizado y dejá vacía `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL`.

Elegí **Todas** como método de recuento para contabilizar cada clic de WhatsApp atribuible a un anuncio. Con Tag Assistant, verificá que cada activación dispare una sola conversión. [Medir clics como conversiones](https://support.google.com/google-ads/answer/6331304?hl=es-419) · [Opciones de recuento](https://support.google.com/google-ads/answer/3438531?hl=es-419)

### 3. Formulario de Contacto

El formulario usa Formspree para enviar emails. Para configurarlo:

1. Crear cuenta en [Formspree](https://formspree.io)
2. Crear un nuevo formulario
3. Copiar el Form ID
4. Actualizar la URL del formulario en `/app/amparos-de-salud/page.tsx`:

```tsx
<form action="https://formspree.io/f/TU_FORM_ID" method="POST">
```

**Alternativa**: Recibir formularios por email sin Formspree:
- Configurar un endpoint API en `/app/api/contact/route.ts` con Nodemailer o SendGrid

### 4. Números de Teléfono y WhatsApp

Actualizar los números de contacto en:
- `/app/amparos-de-salud/page.tsx`
- El número de contacto configurado es `5492916482826` (Agustín Gatti).

## 📁 Estructura del Proyecto

```
app/
  ├── amparos-de-salud/     # Landing page optimizada para SEO
  │   └── page.tsx
  ├── gracias/              # Página de agradecimiento post-formulario
  │   └── page.tsx
  ├── layout.tsx            # Layout principal con GTM
  ├── page.tsx              # Homepage
  └── sitemap.js            # Sitemap para SEO

components/
  ├── navbar.tsx            # Navegación (incluye link a /amparos-de-salud)
  ├── footer.tsx
  └── ui/                   # Componentes de shadcn/ui

lib/
  ├── gtm.tsx               # Integración Google Tag Manager
  └── utils.ts
```

## 🎯 Página de Amparos de Salud

**URL**: [https://www.mglegales.com/amparos-de-salud](https://www.mglegales.com/amparos-de-salud)

### Características implementadas:
- ✅ URL amigable `/amparos-de-salud`
- ✅ Meta tags optimizados para SEO
- ✅ Diseño responsive mobile-first
- ✅ Formulario de contacto
- ✅ CTAs a WhatsApp y teléfono
- ✅ Google Tag Manager integrado
- ✅ Agregado al sitemap
- ✅ Link en el navbar principal

### SEO Optimización:
- **Title**: "Amparos de Salud — MG Abogados Bahía Blanca | Amparo por medicación y tratamientos"
- **Description**: Optimizada para búsquedas locales
- **Open Graph**: Para compartir en redes sociales

## 📊 Tracking de Conversiones

Para trackear cuando un usuario envía el formulario:

```typescript
import { trackConversion } from '@/lib/gtm'

// Al enviar el formulario
trackConversion('form_submit', {
  form_name: 'amparos_de_salud',
  form_location: '/amparos-de-salud'
})
```

## 🚢 Deploy

### Vercel (recomendado)

```bash
# Instalar Vercel CLI
pnpm i -g vercel

# Deploy
vercel
```

Configurar las variables de entorno en el dashboard de Vercel.

### Otros proveedores

El proyecto es compatible con cualquier hosting que soporte Next.js 14+:
- Netlify
- Railway
- DigitalOcean App Platform

## 📝 Próximos Pasos

1. **Actualizar números de contacto** en todos los archivos
2. **Configurar Formspree** o implementar backend para formularios
3. **Agregar Google Tag Manager ID** en variables de entorno
4. **Configurar conversión en Google Ads**
5. **Verificar dominio** www.mglegales.com apunta al deploy
6. **Probar formulario** y tracking de conversiones

## 🛠 Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Analytics**: Vercel Analytics + Google Tag Manager
- **Forms**: Formspree (configurable)

## 📞 Soporte

Para consultas técnicas o modificaciones, contactar al desarrollador.

## Blog y administración

`npm run dev -- --hostname 127.0.0.1` inicia la vista local. El blog público está en `/blog` y el editor en `/admin`. En desarrollo se incluyen tres notas de muestra para visualizar el diseño. Revisar sus contenidos antes de publicar. Las ediciones locales se guardan en `.blog-data/articles.json` (ignorado por Git).

Para producción en Vercel:

- Configurar `DATABASE_URL` con una conexión PostgreSQL (si se usa Neon, preferir la conexión agrupada para la aplicación).
- Aplicar `db/blog.sql` a la base de datos seleccionada con la conexión directa para migraciones. El esquema se administra como parte del repositorio.
- Configurar `ADMIN_USER` y `ADMIN_PASSWORD`: son el usuario y la contraseña para entrar a `/admin`. La sesión va en una cookie firmada (HttpOnly, Secure, SameSite=Strict): con «Recordarme» dura 30 días y el usuario queda guardado en ese navegador; sin la casilla, se cierra al cerrar el navegador (y a más tardar en 12 horas); tras 5 intentos fallidos desde la misma dirección, el ingreso se bloquea 15 minutos. Sin estas variables, el admin no permite entrar.
- Configurar un `BLOG_ADMIN_TOKEN` secreto y suficientemente aleatorio. Lo usan el MCP y los scripts (`Authorization: Bearer`), y también firma las sesiones. Cambiarlo, o cambiar la contraseña, cierra todas las sesiones.
- El archivo JSON de desarrollo no se importa automáticamente. Los artículos definitivos deben publicarse desde el editor o MCP después de la revisión jurídica.

Para un servidor único con disco persistente, `BLOG_DATA_FILE` permite utilizar un archivo JSON explícito. En una plataforma serverless usar PostgreSQL.

### Métricas

El sitio registra sus propias métricas, sin cookies ni datos personales: páginas vistas y clics reales en WhatsApp, teléfono, correo y «cómo llegar», además de los formularios enviados. Un identificador aleatorio en `sessionStorage` permite contar visitas, no personas. Los eventos se guardan en la tabla `mg_events`, que se crea sola en la base de `DATABASE_URL`. Solo se registran eventos del dominio de producción (`mglegales.com` / `www.mglegales.com`) con `VERCEL_ENV=production`. El resumen utiliza exclusivamente eventos de producción y está en la pestaña **Resumen** de `/admin` y en `GET /api/stats?days=30`. Al seleccionar un día se puede consultar cada interacción, con hora argentina, página, botón, origen de la visita, página de entrada y datos UTM disponibles. Los registros previos conservan su información original.

### MCP (ChatGPT, Claude, Gemini)

Servidor MCP Streamable HTTP con dos accesos:

- `/api/mcp` con el encabezado `Authorization: Bearer <BLOG_ADMIN_TOKEN>`.
- `/api/mcp/<clave>` para clientes que solo aceptan una URL (ChatGPT, claude.ai). La clave se deriva de `BLOG_ADMIN_TOKEN`; la URL completa y los pasos para cada asistente están en la pestaña **Conectar IA** de `/admin`. Al cambiar `BLOG_ADMIN_TOKEN` todas las URL de conector dejan de funcionar.

Herramientas: `list_articles`, `get_article`, `create_article` y `update_article` (contenido en Markdown o en bloques), `publish_article`, `unpublish_article`, `delete_article` y `get_stats`. Solo los artículos publicados figuran en las páginas públicas y en el sitemap.

### SEO y GEO

El rediseño mantiene las URL públicas y sus redirecciones permanentes, enlaza los servicios con sus artículos relacionados y expone contenido jurídico en HTML junto a fuentes oficiales. Cuenta con datos estructurados de organización, sitio, servicios, navegación y artículos, canonicals y metadatos por página. Los borradores, la administración y las API quedan fuera del índice.

Antes de publicar, comprobar la configuración de Search Console y conservar una referencia de clics, impresiones y consultas por URL. Tras una publicación aprobada, comparar las métricas por página y revisar la cobertura, el sitemap y los resultados de búsqueda generativa.

### Panel de rendimiento

El resumen compara el período elegido con el anterior y muestra las áreas jurídicas, campañas UTM, páginas de entrada, conversiones por página (interacciones por cada 100 vistas), evolución de cuatro meses y horarios de mayor actividad. El seguimiento comercial registra por fecha consultas efectivas y clientes nuevos originados en el sitio, así como inversión y conversiones publicitarias manuales en ARS. Los campos sin datos quedan vacíos.

El resumen ejecutivo utiliza Vercel AI Gateway con la identidad OIDC del proyecto o `AI_GATEWAY_API_KEY`. Se genera sobre métricas agregadas y se guarda durante 24 horas. Si la IA no está disponible, el panel muestra un informe calculado identificado como tal. Se puede elegir el modelo con `MG_INSIGHTS_AI_MODEL`.

Para activar la consulta de Google Ads, configurar en Vercel las variables de servidor `GOOGLE_ADS_CUSTOMER_ID`, `GOOGLE_ADS_DEVELOPER_TOKEN`, `GOOGLE_ADS_CLIENT_ID`, `GOOGLE_ADS_CLIENT_SECRET`, `GOOGLE_ADS_REFRESH_TOKEN` y `GOOGLE_ADS_PRODUCTION_CAMPAIGN_IDS` (IDs de las campañas del dominio de producción separados por coma). `GOOGLE_ADS_LOGIN_CUSTOMER_ID` es opcional para cuentas administradoras. La consulta es de solo lectura. Mientras falte la conexión, se pueden ingresar cifras publicitarias manuales desde el seguimiento comercial.
