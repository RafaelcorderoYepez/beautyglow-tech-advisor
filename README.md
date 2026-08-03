# Beauty Tech Generator

Create a full-stack production-ready web application in React with TypeScript, Tailwind CSS, Lucide icons, and Shadcn UI components for a Tech Consultancy Generator aimed at Hair Salons, Barber Shops, and Beauty Centers in Santiago, Chile.

### APP ARCHITECTURE & NAVIGATION

The app has two access modes:

1. Client Flow (Public Portal): Multi-step assessment survey to request a diagnosis & commercial proposal.

2. Admin / Consultant Flow: Protected by email/password login, featuring a dashboard, analytics, and an interactive proposal editor with markdown export.

---

### 1. PUBLIC CLIENT PORTAL

#### Header:

- Left: Title "Consultoría Tecnológica", Subtitle "Para Salones de Belleza y Peluquerías".

- Right: Button "Admin" (navigates/opens Admin Login Modal).

#### Multi-step Survey (Steps 1 to 6):

Includes progress indicators and step labels.

- **Step 1: Contact Information**

  - Contact Name (`text`)

  - Contact Email (`email`)

  - Contact Phone (`tel`)

- **Step 2: Business Details**

  - Business Name (`text`)

  - Legal Name / Razón Social (`text`)

  - Address (`text`)

  - Phone (`tel`)

  - Business Hours (`text`)

  - Target Audience (`multi-select badges`): Mujeres / Damas, Hombres / Barbería, Clientes VIP / Premium, Público Juvenil / Tendencias, Familias y Niños, Novias y Eventos Especiales.

  - Scope Switch Card:

    - Icon: `Globe`

    - Title: "Solicitar sitio web"

    - Subtitle: "Sitio corporativo y comercial con catálogo de servicios, Google Maps, WhatsApp, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."

    - Toggle: Active by default (`true`). *If set to false, steps 3, 4, and 5 are hidden and user goes directly to Step 6.*

- **Step 3: Digital Presence** *(Only visible if Web Scope Toggle is ON)*

  - Has Own Domain? (`Radio`: Yes / No) -> If Yes, show text input "Current Domain URL".

  - Company Email (`email`)

  - Brand Tone (`Single Select`): "Elegante / Glamuroso", "Moderno / Minimalista", "Cálido / Familiar", "Urbano / Trend".

  - Color Palette Preference (`text input`, hint: "Rosa Gold y Blanco" or "Negro Mate y Dorado").

- **Step 4: Beauty Specialties** *(Only visible if Web Scope Toggle is ON)*

  - Checkbox grid / Multi-select: Peluquería y Colorimetría (Balayage/Tintes), Barbería Tradicional y Corte Masculino, Estética Facial y Corporal, Manicure, Pedicure y Nail Art, Maquillaje Profesional y Novias, Spa, Masajes y Depilación.

- **Step 5: Advanced Web Features** *(Only visible if Web Scope Toggle is ON)*

  - Add-ons (`multi-select`): Sistema de Agendamiento e Reservas Online, Catálogo Digital de Servicios con Galería (Antes/Después), Cotizador de Servicios Personalizados (Novias/Color), Programa de Fidelización (Puntos por Visita), Recordatorios de Cita por WhatsApp.

  - Payment Gateways / Abonos (`multi-select`): Webpay Plus (Transbank), Mercado Pago, Flow, Transbank POS Direct.

  - AI Modules (`multi-select`): Chatbot Recepcionista en WhatsApp (Agendamiento e Info), Generador IA de Respuestas a Reseñas (Google/Instagram), IA de Recomendación de Tratamientos y Productos, IA de Proyección de Insumos y Stock.

- **Step 6: Operational Automation (Automation Blueprint)**

  - Scope Switch Card:

    - Icon: `Cpu` / `Zap`

    - Title: "Solicitar Automatización Operativa"

    - Subtitle: "Diagnóstico de cuellos de botella y roadmap modular por fases: SII, Pago de Comisiones a Estilistas, Fintoc, Inventario de Insumos, Previred."

    - Toggle: Enable/Disable Operational Automation.

  - If Active, display Checkbox multi-select for Operational Processes:

    - Emisión Automática de Boletas Electrónicas SII (Integrado a caja/agendamiento)

    - Cálculo y Liquidación Automática de Comisiones a Estilistas/Barberos

    - Conciliación Bancaria Automática (Fintoc + Transbank/MercadoPago)

    - Control Digital de Inventario de Productos e Insumos Capilares/Estéticos

    - Recepción OCR Automática de Facturas de Proveedores (Marcas de belleza)

    - Gestión Automatizada de Turnos, Bloqueos de Agenda y Nómina (Previred)

#### Global Action Buttons for Survey:

- Back Button (Steps 2 to 6)

- Next Button (Steps 1 to 5)

- Submit Button "Solicitar diagnóstico y propuesta" (Step 6 only).

#### Submission Success Modal:

When clicking Submit on Step 6, open a Modal:

- Success Check Icon (Green)

- Title: "Diagnóstico recibido"

- Detail: "Hemos recibido su solicitud. Un consultor revisará las necesidades de su salón y le enviará una propuesta personalizada por email en las próximas 48 horas hábiles."

- Button: "Volver" (resets state and returns to Step 1).

#### Universal Footer Notice (on every survey step):

"Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros."

---

### 2. ADMIN / CONSULTANT PANEL

#### Authentication:

- Modal or dedicated route with Email & Password fields + Login button.

#### Admin Header:

- Left: Title "Panel Consultor", Subtitle "Revisión de diagnósticos para Salones y Peluquerías".

- Right: Button "Volver a Web Client" or "Cerrar Sesión".

#### Admin Dashboard View:

1. Analytics Cards Header:

   - Card 1: Total Leads (count)

   - Card 2: Nuevos (count)

   - Card 3: Propuestas enviadas (count)

2. Requests Data Table with columns:

   - Empresa / Salón (Business Name)

   - Contacto (Name & Email)

   - Estado (Badge: Nuevo, En Revisión, Enviado)

   - Acción: "Revisar" button leading to Request Detail View.

---

### 3. REQUEST DETAIL VIEW (Interactive Consultant Workspace)

#### Detail Header:

- Left: Back arrow to leads list + Title "Salón: [Business Name]", Subtitle "[Contact Name] - [Email]".

- Right Actions:

  - "Guardar" (Saves consultant edits)

  - "Descargar PDF" (Triggers browser print to PDF for active tab view)

  - "Aprobar y enviar propuesta por email" (Opens `mailto:` link populated with client email, subject, and proposal summary body).

#### Two-Column Main Layout:

##### LEFT COLUMN (35% Width) - Inputs & Pricing Engine:

###### 1. TARJETA "Diagnóstico del Cliente"

Resumen estructurado con subtítulos numerados y campos clave en texto enriquecido:

- **1.1 CONTACTO**:

  - Nombre

  - Email

  - Teléfono

- **1.2 NEGOCIO**:

  - Salón / Razón Social

  - Dirección

  - Teléfono empresa

  - Horario de atención

  - Público objetivo (Badges o texto)

  - Propuesta de valor / Descripción del concepto

- **1.3 SITIO WEB & BRANDING** (Si aplica según el toggle de alcance):

  - Dominio actual (Sí/No y cuál)

  - Correo corporativo

  - Tono de marca

  - Paleta / colores

- **2. ESPECIALIDADES Y SERVICIOS**:

  - Organizar las especialidades del salón seleccionadas en el survey en badges agrupados por categoría (Peluquería, Barbería, Manicure, Estética, etc.).

- **3. CUELLOS DE BOTELLA Y AUTOMATIZACIÓN**:

  - Mostrar los procesos operativos seleccionados para automatización (SII, Comisiones de estilistas, Conciliación bancaria, Inventario de insumos, Previred) formateados con badges estructurados.

- **4. FEATURES / PAGOS / IA**:

  - Badges bien organizados con los Add-ons seleccionados (Agendamiento, Cotizador, etc.), Pasarelas de Pago/Abonos y Módulos de IA elegidos.

---

###### 2. TARJETA "Motor de Precios"

Calculador de precios interactivo:

- **Entradas en grid de 2 columnas para desglosar costos**:

  - Base Sitio Web

  - Por especialidad / catálogo de servicios

  - Por automatización (SII, Comisiones, etc.)

  - Por módulo de IA

  - Pasarela de pagos / Sistema de Abonos

  - Por feature / add-on web (Agendamiento, etc.)

- **Controles avanzados**:

  - Slider para "Descuento aplicado (%)"

  - Slider para "Retainer mensual (%)"

- **Overrides por línea**:

  - Campos de entrada individuales para editar el precio final de cada ítem dinámicamente si el consultor desea hacer un ajuste manual.

- **Totales resaltados**:

  - Tarjetas de resumen para Subtotal, Total Proyecto y Retainer Mensual.

---

###### 3. TARJETA "Notas y Condiciones"

Campos de edición para:

- Términos de pago (`50% pie a la firma, 50% contra entrega y capacitación`)

- Observaciones del consultor (Textarea)

##### RIGHT COLUMN (65% Width) - Tabbed Content Viewer:

- **Tab 1: Website PRD (`.md` preview)**

  - Formatted view of Product Requirement Document detailing Web specifications, target audience, brand tone, colors, chosen add-ons, payment gateways, and AI modules.

  - Top button: "Copiar PRD (.md)"

- **Tab 2: Automation Blueprint (`.md` preview)**

  - Formatted view of automation strategy detailing selected workflows (SII, Comisiones a Estilistas, Fintoc, Inventario de Insumos, Previred) with architecture and phased implementation steps.

  - Top button: "Copiar Blueprint (.md)"

- **Tab 3: Propuesta Comercial (Rich Document / Preview)**

  - Structure:

    1. Header: "PROPUESTA COMERCIAL" + Client Contact Data + Validity Date (15 days).

    2. Resumen Ejecutivo & Objetivo del Salón.

    3. Alcance Web (if selected): Core pages (Home, Nosotros/Equipo de Estilistas, Servicios/Tarifario, Galería/Trabajos, Contacto, Ubicación Google Maps, WCAG 2.1 AA Accessibility Widget), Especialidades, Add-ons (Agendamiento online), Pasarelas de Pago.

    4. Alcance Automatización (if selected): Detailed workflows (SII, Comisiones, Control de Insumos).

    5. Inversión (Dynamic table pulled from the Pricing Engine).

    6. Cumplimiento Regulatorio y Accesibilidad:

       - Protección de Datos: Ley 19.628 / Ley 21.719, Ley 19.799 (Firma Electrónica), Normativa SII (DTE & Certificado .pfx).

       - Estándar WCAG 2.1 AA: Dynamic font scaling, high contrast, gray scale, readable font (OpenDyslexic), keyboard navigation, screen reader ARIA.

    7. Plan de Trabajo (Sprint Roadmap Table):

       - S1 (W1-2): Discovery, Book de Marca & Arquitectura de Servicios.

       - S2 (W3-4): Core Web + Módulo de Agendamiento + WCAG 2.1 AA Widget.

       - S3 (W5-6): Pasarela de Pagos + Chatbot Recepcionista IA + QA + Go-Live.

    8. SLA y Mantenimiento: 99.5% uptime, P1 response < 4h, Maintenance window Sunday 02:00-05:00 Chilean Time.

    9. Supuestos y Exclusiones.

    10. Observaciones del Consultor (from Left Column).

    11. Aceptación y Firma (2-Column Signature Box: Cliente / Consultor).

    12. Footer Notice: "Documento confidencial. Su contenido no debe reproducirse sin autorización expresa."

  - Top button: "Copiar Propuesta (.md)"

---

### DESIGN & UX GUIDELINES

- Styling: Modern Chilean Tech-Consultancy aesthetic with a sophisticated beauty/lifestyle touch. Clean typography, dark slate headers with elegant rose-gold or warm champagne accents.

- Responsive design with smooth tab switching and step transitions.

- Store state locally or in memory so admin can test mock leads created through the survey.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://beautyglow-tech-advisor.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/de15b322-ece3-4a8d-a849-2dba83b1f7f5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
