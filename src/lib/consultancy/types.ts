export type LeadStatus = "Nuevo" | "En Revisión" | "Enviado";

export interface SurveyData {
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  businessName: string;
  legalName: string;
  address: string;
  businessPhone: string;
  businessHours: string;
  valueProposition: string;
  targetAudience: string[];
  wantsWeb: boolean;
  hasDomain: boolean;
  domainUrl: string;
  companyEmail: string;
  brandTone: string;
  colorPalette: string;
  specialties: string[];
  addons: string[];
  gateways: string[];
  aiModules: string[];
  wantsAutomation: boolean;
  automations: string[];
}

export interface Pricing {
  webBase: number;
  perSpecialty: number;
  perAutomation: number;
  perAiModule: number;
  perGateway: number;
  perAddon: number;
  /** Precio por cada ítem "Otros" marcado (opcional: leads antiguos no lo traen). */
  perOther?: number;
  discountPct: number;
  retainerPct: number;
  overrides: Record<string, number>;
}

export interface Lead {
  id: string;
  createdAt: string;
  status: LeadStatus;
  survey: SurveyData;
  pricing: Pricing;
  paymentTerms: string;
  consultantNotes: string;
}

export const emptySurvey = (): SurveyData => ({
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  businessName: "",
  legalName: "",
  address: "",
  businessPhone: "",
  businessHours: "Lun a Vie 09:00–20:00 · Sáb 10:00–14:00",
  valueProposition: "",
  targetAudience: [],
  wantsWeb: true,
  hasDomain: false,
  domainUrl: "",
  companyEmail: "",
  brandTone: "",
  colorPalette: "",
  specialties: [],
  addons: [],
  gateways: [],
  aiModules: [],
  wantsAutomation: false,
  automations: [],
});

export const defaultPricing = (): Pricing => ({
  webBase: 1200000,
  perSpecialty: 90000,
  perAutomation: 450000,
  perAiModule: 380000,
  perGateway: 220000,
  perAddon: 260000,
  perOther: 500000,
  discountPct: 0,
  retainerPct: 8,
  overrides: {},
});

export const defaultPaymentTerms = "50% pie a la firma, 50% contra entrega y capacitación.";
