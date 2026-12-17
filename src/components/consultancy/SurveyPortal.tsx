import { useState } from "react";
import { toast } from "sonner";
import { Check, ChevronLeft, ChevronRight, Cpu, Globe, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { OptionPicker, PALETTE_CUSTOM_LABEL, PALETTE_PRESETS, SurveyHero, SurveyStepper, ToggleRow, heroSubtitle } from "@/components/survey-kit";
import {
  AI_MODULES,
  AUTOMATION_PROCESSES,
  BRAND_TONES,
  PAYMENT_GATEWAYS,
  SPECIALTIES,
  STEP_LABELS,
  TARGET_AUDIENCES,
  WEB_ADDONS,
} from "@/lib/consultancy/constants";
import { emptySurvey, type SurveyData } from "@/lib/consultancy/types";
import { useLeads } from "@/lib/consultancy/store";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function SurveyPortal() {
  const { addLead } = useLeads();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SurveyData>(emptySurvey());
  const [done, setDone] = useState(false);

  const set = <K extends keyof SurveyData>(key: K, value: SurveyData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const toggleIn = (key: keyof SurveyData) => (item: string) =>
    setData((d) => {
      const arr = d[key] as string[];
      return { ...d, [key]: arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item] };
    });

  const visibleSteps = data.wantsWeb ? [1, 2, 3, 4, 5, 6] : [1, 2, 6];
  const idx = visibleSteps.indexOf(step);
  const next = () => {
    if (step === 1 && (!data.contactName.trim() || !/\S+@\S+\.\S+/.test(data.contactEmail))) {
      toast.error("Complete el nombre y un email de contacto válido.");
      return;
    }
    if (step === 2 && !data.businessName.trim()) {
      toast.error("Ingrese el nombre del salón.");
      return;
    }
    if (step === 2 && data.targetAudience.length === 0) {
      toast.error("Seleccione al menos un público objetivo.");
      return;
    }
    if (step === 3 && !data.brandTone) {
      toast.error("Seleccione el tono de marca.");
      return;
    }
    if (step === 3 && !data.colorPalette.trim()) {
      toast.error("Elija una paleta de colores o escriba su combinación.");
      return;
    }
    if (step === 3 && data.hasDomain && !data.domainUrl.trim()) {
      toast.error("Indique el dominio actual.");
      return;
    }
    setStep(visibleSteps[Math.min(idx + 1, visibleSteps.length - 1)] ?? step);
  };
  const back = () => setStep(visibleSteps[Math.max(idx - 1, 0)] ?? step);

  const submit = () => {
    addLead(data);
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setData(emptySurvey());
    setStep(1);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <SurveyHero
        title="Diagnóstico tecnológico de su salón"
        subtitle={heroSubtitle(visibleSteps.length, "salón de belleza")}
      />
      <div className="mb-8 mt-8">
        <SurveyStepper
          steps={visibleSteps.map((n) => STEP_LABELS[n - 1] ?? "")}
          current={idx}
        />
      </div>

      <Card className="shadow-elegant animate-in fade-in-50 duration-300">
        <CardHeader>
          <CardTitle className="font-display text-2xl">
            {STEP_LABELS[step - 1]}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre de contacto">
                <Input value={data.contactName} onChange={(e) => set("contactName", e.target.value)} placeholder="María Fernández" />
              </Field>
              <Field label="Email de contacto">
                <Input type="email" value={data.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="maria@salon.cl" />
              </Field>
              <Field label="Teléfono">
                <Input type="tel" value={data.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} placeholder="+56 9 1234 5678" />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre del salón">
                  <Input value={data.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder="Studio Belleza Providencia" />
                </Field>
                <Field label="Razón social">
                  <Input value={data.legalName} onChange={(e) => set("legalName", e.target.value)} placeholder="Studio Belleza Providencia SpA" />
                </Field>
                <Field label="Dirección">
                  <Input value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="Av. Providencia 1234, Santiago" />
                </Field>
                <Field label="Teléfono empresa">
                  <Input type="tel" value={data.businessPhone} onChange={(e) => set("businessPhone", e.target.value)} placeholder="+56 2 2345 6789" />
                </Field>
                <Field label="Horario de atención">
                  <Input value={data.businessHours} onChange={(e) => set("businessHours", e.target.value)} placeholder="Lun a Sáb 10:00 - 20:00" />
                </Field>
              </div>
              <Field label="Propuesta de valor / concepto">
                <Textarea rows={3} value={data.valueProposition} onChange={(e) => set("valueProposition", e.target.value)} placeholder="Ej.: Estilismo de autor, cuidado capilar sostenible y atención personalizada" />
              </Field>
              <Field label="Público objetivo">
                <OptionPicker options={TARGET_AUDIENCES} value={data.targetAudience} onChange={(v) => set("targetAudience", v)} multiple />
              </Field>

              <ToggleRow
                icon={<Globe className="size-5" />}
                title="Solicitar sitio web"
                subtitle="Sitio corporativo y comercial con catálogo de servicios, Google Maps, WhatsApp, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."
                checked={data.wantsWeb}
                onChange={(v) => set("wantsWeb", v)}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <Field label="¿Tiene dominio propio?">
                <OptionPicker
                  options={["Sí", "No"]}
                  value={data.hasDomain ? "Sí" : "No"}
                  onChange={(v) => set("hasDomain", v === "Sí")}
                />
              </Field>
              {data.hasDomain && (
                <Field label="Dominio actual">
                  <Input value={data.domainUrl} onChange={(e) => set("domainUrl", e.target.value)} placeholder="www.misalon.cl" />
                </Field>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Correo corporativo">
                  <Input type="email" value={data.companyEmail} onChange={(e) => set("companyEmail", e.target.value)} />
                </Field>
              </div>
              <Field label="Paleta de colores">
                <OptionPicker options={PALETTE_PRESETS} value={data.colorPalette} onChange={(v) => set("colorPalette", v)} custom={PALETTE_CUSTOM_LABEL} />
              </Field>
              <Field label="Tono de marca">
                <OptionPicker options={BRAND_TONES} value={data.brandTone} onChange={(v) => set("brandTone", v)} />
              </Field>
            </div>
          )}

          {step === 4 && (
            <OptionPicker
              options={SPECIALTIES.map((x) => x.label)}
              value={data.specialties}
              onChange={(v) => set("specialties", v)}
              multiple
              cols={2}
            />
          )}

          {step === 5 && (
            <div className="space-y-6">
              <Field label="Add-ons web">
                <OptionPicker options={WEB_ADDONS} value={data.addons} onChange={(v) => set("addons", v)} multiple />
              </Field>
              <Field label="Pasarelas de pago / abonos">
                <OptionPicker options={PAYMENT_GATEWAYS} value={data.gateways} onChange={(v) => set("gateways", v)} multiple />
              </Field>
              <Field label="Módulos de IA">
                <OptionPicker options={AI_MODULES} value={data.aiModules} onChange={(v) => set("aiModules", v)} multiple />
              </Field>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <ToggleRow
                icon={<Cpu className="size-5" />}
                title="Solicitar Automatización Operativa"
                subtitle="Diagnóstico de cuellos de botella y roadmap modular por fases: SII, Pago de Comisiones a Estilistas, Fintoc, Inventario de Insumos, Previred."
                checked={data.wantsAutomation}
                onChange={(v) => set("wantsAutomation", v)}
              />
              {data.wantsAutomation && (
                <OptionPicker
                  options={AUTOMATION_PROCESSES}
                  value={data.automations}
                  onChange={(v) => set("automations", v)}
                  multiple
                />
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-border pt-5">
            <div>
              {idx > 0 && (
                <Button variant="outline" onClick={back}>
                  <ChevronLeft className="h-4 w-4" /> Atrás
                </Button>
              )}
            </div>
            {step === 6 ? (
              <Button onClick={submit}>
                <Send className="h-4 w-4" /> Solicitar diagnóstico y propuesta
              </Button>
            ) : (
              <Button onClick={next}>
                Siguiente <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5" />
        Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros.
      </p>

      <Dialog open={done} onOpenChange={(o) => !o && reset()}>
        <DialogContent className="max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-chart-3/20">
            <Check className="h-7 w-7 text-chart-3" />
          </div>
          <h2 className="font-display text-2xl">Diagnóstico recibido</h2>
          <p className="text-sm text-muted-foreground">
            Hemos recibido su solicitud. Un consultor revisará las necesidades de su salón y le enviará una propuesta
            personalizada por email en las próximas 48 horas hábiles.
          </p>
          <Button className="mt-2" onClick={reset}>
            Volver
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
