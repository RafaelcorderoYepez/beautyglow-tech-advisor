import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  defaultPaymentTerms,
  defaultPricing,
  type Lead,
  type LeadStatus,
  type SurveyData,
} from "./types";
import { submitLead } from "@/lib/lead-sync";

const KEY = "consultoria-leads-v1";

interface Ctx {
  leads: Lead[];
  addLead: (survey: SurveyData) => void;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  setStatus: (id: string, status: LeadStatus) => void;
}

const LeadsContext = createContext<Ctx | null>(null);

export function LeadsProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLeads(JSON.parse(raw) as Lead[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(leads));
    } catch {
      /* ignore */
    }
  }, [leads]);

  const addLead = useCallback((survey: SurveyData) => {
    submitLead({
      sector: "salones_belleza",
      source: "beautyglow-tech-advisor",
      contact_name: survey.contactName,
      company_name: survey.businessName,
      email: survey.contactEmail,
      phone: survey.contactPhone,
      wants_website: survey.wantsWeb,
      wants_automation: survey.wantsAutomation,
      answers: survey,
    });
    setLeads((prev) => [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        status: "Nuevo",
        survey,
        pricing: defaultPricing(),
        paymentTerms: defaultPaymentTerms,
        consultantNotes: "",
      },
      ...prev,
    ]);
  }, []);

  const updateLead = useCallback((id: string, patch: Partial<Lead>) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  const setStatus = useCallback(
    (id: string, status: LeadStatus) => updateLead(id, { status }),
    [updateLead],
  );

  const value = useMemo(() => ({ leads, addLead, updateLead, setStatus }), [leads, addLead, updateLead, setStatus]);
  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>;
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) throw new Error("useLeads must be used within LeadsProvider");
  return ctx;
}
