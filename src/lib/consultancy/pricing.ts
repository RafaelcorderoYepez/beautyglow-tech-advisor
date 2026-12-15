import type { Lead, Pricing, SurveyData } from "./types";
import { OTHER_DEFAULT_PRICE, splitOthers } from "@/components/survey-kit";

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
  const spec = splitOthers(survey.specialties).regular;
  const addons = splitOthers(survey.addons).regular;
  const gateways = splitOthers(survey.gateways).regular;
  const ai = splitOthers(survey.aiModules).regular;
  const autos = splitOthers(survey.automations).regular;
  /** Cada "Otros" marcado es una línea aparte, editable por el consultor. */
  const others = (cat: string, list: string[]) =>
    splitOthers(list).others.forEach((t, i) =>
      raw.push({
        key: `other:${cat}:${i}`,
        label: `Otros (${cat}): ${t || "sin especificar"}`,
        qty: 1,
        unit: pricing.perOther ?? OTHER_DEFAULT_PRICE,
      }),
    );
  if (survey.wantsWeb) {
    raw.push({ key: "webBase", label: "Base Sitio Web corporativo (WCAG 2.1 AA)", qty: 1, unit: pricing.webBase });
    if (spec.length)
      raw.push({
        key: "specialties",
        label: "Catálogo de especialidades y servicios",
        qty: spec.length,
        unit: pricing.perSpecialty,
      });
    others("especialidad", survey.specialties);
    if (addons.length) raw.push({ key: "addons", label: "Add-ons web", qty: addons.length, unit: pricing.perAddon });
    others("add-on", survey.addons);
    if (gateways.length)
      raw.push({
        key: "gateways",
        label: "Pasarelas de pago / sistema de abonos",
        qty: gateways.length,
        unit: pricing.perGateway,
      });
    others("pasarela de pago", survey.gateways);
    if (ai.length) raw.push({ key: "ai", label: "Módulos de IA", qty: ai.length, unit: pricing.perAiModule });
    others("módulo IA", survey.aiModules);
  }
  if (survey.wantsAutomation) {
    if (autos.length)
      raw.push({
        key: "automation",
        label: "Automatización operativa",
        qty: autos.length,
        unit: pricing.perAutomation,
      });
    others("automatización", survey.automations);
  }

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
