import { CLP, computeTotals } from "./pricing";
import type { Lead } from "./types";

const list = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- (No seleccionado)");

export function validityDate(from: string) {
  const d = new Date(from);
  d.setDate(d.getDate() + 15);
  return d.toLocaleDateString("es-CL");
}

export function buildPrd(lead: Lead) {
  const s = lead.survey;
  return `# PRD — Sitio Web ${s.businessName || "(Salón)"}

## 1. Contexto
- **Razón social:** ${s.legalName || "—"}
- **Dirección:** ${s.address || "—"}
- **Horario:** ${s.businessHours || "—"}
- **Contacto:** ${s.contactName} · ${s.contactEmail} · ${s.contactPhone}
- **Propuesta de valor:** ${s.valueProposition || "—"}

## 2. Público objetivo
${list(s.targetAudience)}

## 3. Marca
- **Tono de marca:** ${s.brandTone || "—"}
- **Paleta / colores:** ${s.colorPalette || "—"}
- **Dominio:** ${s.hasDomain ? s.domainUrl || "Sí (por confirmar)" : "No posee (se gestiona registro .cl)"}
- **Correo corporativo:** ${s.companyEmail || "—"}

## 4. Arquitectura de páginas
- Home
- Nosotros / Equipo de estilistas
- Servicios / Tarifario
- Galería de trabajos (Antes / Después)
- Contacto
- Ubicación con Google Maps
- Widget de accesibilidad WCAG 2.1 AA
- Botón flotante de WhatsApp

## 5. Especialidades a publicar
${list(s.specialties)}

## 6. Add-ons funcionales
${list(s.addons)}

## 7. Pasarelas de pago / abonos
${list(s.gateways)}

## 8. Módulos de IA
${list(s.aiModules)}

## 9. Requisitos no funcionales
- Core Web Vitals en verde (LCP < 2.5s), SEO local Santiago.
- Accesibilidad WCAG 2.1 AA: escalado de fuente, alto contraste, escala de grises, fuente legible (OpenDyslexic), navegación por teclado y ARIA para lectores de pantalla.
- Ley 19.628 / Ley 21.719: consentimiento y política de privacidad.
`;
}

export function buildBlueprint(lead: Lead) {
  const s = lead.survey;
  return `# Automation Blueprint — ${s.businessName || "(Salón)"}

## 1. Diagnóstico de cuellos de botella
${list(s.automations)}

## 2. Arquitectura objetivo
- **Capa de captura:** agenda + POS del salón como fuente de verdad.
- **Orquestación:** workflows event-driven (webhooks) con reintentos y trazabilidad.
- **Integraciones:** SII (DTE, certificado .pfx), Transbank / Mercado Pago, Fintoc (conciliación), Previred (nómina), OCR de facturas de proveedores.
- **Observabilidad:** log de ejecuciones, alertas por fallo y panel de indicadores.

## 3. Roadmap por fases
### Fase 1 — Facturación y caja (semanas 1-2)
- Emisión automática de boletas electrónicas SII desde el cierre de servicio.
- Validación de folios y respaldo de DTE.

### Fase 2 — Comisiones y conciliación (semanas 3-4)
- Cálculo automático de comisiones por estilista/barbero con reglas por servicio.
- Conciliación bancaria automática Fintoc + Transbank / Mercado Pago.

### Fase 3 — Insumos y personal (semanas 5-6)
- Control digital de inventario de insumos capilares y estéticos con punto de reposición.
- Recepción OCR de facturas de proveedores.
- Turnos, bloqueos de agenda y nómina Previred.

## 4. KPIs esperados
- -70% tiempo administrativo mensual.
- 100% de boletas emitidas dentro del día.
- Quiebre de stock de insumos < 2%.
`;
}

export function buildProposal(lead: Lead) {
  const s = lead.survey;
  const { lines, subtotal, discount, total, retainer } = computeTotals(lead);
  const table = [
    "| Ítem | Cant. | Total |",
    "| --- | ---: | ---: |",
    ...lines.map((l) => `| ${l.label} | ${l.qty} | ${CLP(l.total)} |`),
    `| **Subtotal** |  | **${CLP(subtotal)}** |`,
    `| Descuento (${lead.pricing.discountPct}%) |  | -${CLP(discount)} |`,
    `| **Total proyecto** |  | **${CLP(total)}** |`,
    `| Retainer mensual (${lead.pricing.retainerPct}%) |  | ${CLP(retainer)} |`,
  ].join("\n");

  return `# PROPUESTA COMERCIAL

**Cliente:** ${s.businessName || "—"} (${s.legalName || "—"})
**Contacto:** ${s.contactName} · ${s.contactEmail} · ${s.contactPhone}
**Validez de la oferta:** ${validityDate(lead.createdAt)}

## 1. Resumen ejecutivo y objetivo del salón
Digitalizar la operación de ${s.businessName || "el salón"} en Santiago de Chile${
    s.valueProposition ? `, potenciando su propuesta de valor: ${s.valueProposition}` : ""
  }. El foco es aumentar reservas, reducir carga administrativa y profesionalizar la experiencia de cliente.

${
  s.wantsWeb
    ? `## 2. Alcance web
Páginas core: Home, Nosotros / Equipo de Estilistas, Servicios / Tarifario, Galería de trabajos, Contacto, Ubicación con Google Maps y widget de accesibilidad WCAG 2.1 AA.

**Especialidades:**
${list(s.specialties)}

**Add-ons:**
${list(s.addons)}

**Pasarelas de pago:**
${list(s.gateways)}

**Módulos de IA:**
${list(s.aiModules)}
`
    : ""
}
${
  s.wantsAutomation
    ? `## 3. Alcance automatización
${list(s.automations)}
`
    : ""
}
## 4. Inversión
${table}

**Condiciones de pago:** ${lead.paymentTerms}

## 5. Cumplimiento regulatorio y accesibilidad
- Protección de datos: Ley 19.628 y Ley 21.719.
- Firma electrónica: Ley 19.799.
- Normativa SII: DTE y certificado digital .pfx.
- WCAG 2.1 AA: escalado dinámico de fuente, alto contraste, escala de grises, fuente legible (OpenDyslexic), navegación por teclado y ARIA para lectores de pantalla.

## 6. Plan de trabajo
| Sprint | Semanas | Entregable |
| --- | --- | --- |
| S1 | W1-2 | Discovery, Book de Marca y Arquitectura de Servicios |
| S2 | W3-4 | Core Web + Módulo de Agendamiento + Widget WCAG 2.1 AA |
| S3 | W5-6 | Pasarela de Pagos + Chatbot Recepcionista IA + QA + Go-Live |

## 7. SLA y mantenimiento
- Uptime 99,5%.
- Respuesta a incidentes P1 < 4 horas hábiles.
- Ventana de mantención: domingos 02:00–05:00 hora de Chile.

## 8. Supuestos y exclusiones
- El cliente entrega contenidos, fotografías y certificado digital SII.
- No incluye pauta publicitaria, producción audiovisual ni licencias de terceros.
- Hosting y dominio se facturan por separado a costo de proveedor.

## 9. Observaciones del consultor
${lead.consultantNotes || "—"}

## 10. Aceptación y firma
| Cliente | Consultor |
| --- | --- |
| ${s.contactName || "____________"} | ____________ |
| Fecha: __________ | Fecha: __________ |

---
_Documento confidencial. Su contenido no debe reproducirse sin autorización expresa._
`;
}
