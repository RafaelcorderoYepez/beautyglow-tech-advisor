import type { Lead, Pricing, SurveyData } from "./types";

export interface LineItem {
  key: string;
  label: string;
  qty: number;
  unit: number;
  total: number;
}

export const CLP = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(
    Math.round(n || 0),
  );

export function buildLines(survey: SurveyData, pricing: Pricing): LineItem[] {
  const raw: Omit<LineItem, "total">[] = [];
  if (survey.wantsWeb) {
    raw.push({ key: "webBase", label: "Base Sitio Web corporativo (WCAG 2.1 AA)", qty: 1, unit: pricing.webBase });
    if (survey.specialties.length)
      raw.push({
        key: "specialties",
        label: "Catálogo de especialidades y servicios",
        qty: survey.specialties.length,
        unit: pricing.perSpecialty,
      });
    if (survey.addons.length)
      raw.push({ key: "addons", label: "Add-ons web", qty: survey.addons.length, unit: pricing.perAddon });
    if (survey.gateways.length)
      raw.push({
        key: "gateways",
        label: "Pasarelas de pago / sistema de abonos",
        qty: survey.gateways.length,
        unit: pricing.perGateway,
      });
    if (survey.aiModules.length)
      raw.push({ key: "ai", label: "Módulos de IA", qty: survey.aiModules.length, unit: pricing.perAiModule });
  }
  if (survey.wantsAutomation && survey.automations.length)
    raw.push({
      key: "automation",
      label: "Automatización operativa",
      qty: survey.automations.length,
      unit: pricing.perAutomation,
    });

  return raw.map((l) => ({
    ...l,
    total: pricing.overrides[l.key] ?? l.qty * l.unit,
  }));
}

export function computeTotals(lead: Lead) {
  const lines = buildLines(lead.survey, lead.pricing);
  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const discount = (subtotal * (lead.pricing.discountPct || 0)) / 100;
  const total = subtotal - discount;
  const retainer = (total * (lead.pricing.retainerPct || 0)) / 100;
  return { lines, subtotal, discount, total, retainer };
}
