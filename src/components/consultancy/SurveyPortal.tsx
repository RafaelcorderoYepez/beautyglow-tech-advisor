import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Cpu, Globe, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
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

function Toggle({ value, onToggle, item }: { value: string[]; onToggle: (v: string) => void; item: string }) {
  const active = value.includes(item);
  return (
    <button
      type="button"
      onClick={() => onToggle(item)}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground",
      )}
    >
      {item}
    </button>
  );
}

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
  const next = () => setStep(visibleSteps[Math.min(idx + 1, visibleSteps.length - 1)] ?? step);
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
      {/* Stepper */}
      <div className="mb-8 space-y-3">
        <div className="flex items-center justify-between gap-2 overflow-x-auto text-sm">
          {visibleSteps.map((s, i) => (
            <div key={s} className="flex shrink-0 items-center gap-2">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                  s === step
                    ? "bg-primary text-primary-foreground"
                    : i < idx
                      ? "bg-copper/20 text-copper"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {i < idx ? <Check className="h-4 w-4" /> : s}
              </div>
              <span
                className={cn(
                  "hidden whitespace-nowrap text-xs font-medium md:inline",
                  s === step ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {STEP_LABELS[s - 1]}
              </span>
            </div>
          ))}
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted/60">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${((idx + 1) / visibleSteps.length) * 100}%` }}
          />
        </div>
      </div>


      <Card className="shadow-elegant animate-in fade-in-50 duration-300">
        <CardHeader>
          <CardTitle className="font-display text-2xl">
            Paso {idx + 1} de {visibleSteps.length} · {STEP_LABELS[step - 1]}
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
                  <Input value={data.legalName} onChange={(e) => set("legalName", e.target.value)} />
                </Field>
                <Field label="Dirección">
                  <Input value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="Av. Providencia 1234, Santiago" />
                </Field>
                <Field label="Teléfono empresa">
                  <Input type="tel" value={data.businessPhone} onChange={(e) => set("businessPhone", e.target.value)} />
                </Field>
                <Field label="Horario de atención">
                  <Input value={data.businessHours} onChange={(e) => set("businessHours", e.target.value)} placeholder="Lun a Sáb 10:00 - 20:00" />
                </Field>
              </div>
              <Field label="Propuesta de valor / concepto">
                <Textarea rows={3} value={data.valueProposition} onChange={(e) => set("valueProposition", e.target.value)} />
              </Field>
              <Field label="Público objetivo">
                <div className="flex flex-wrap gap-2">
                  {TARGET_AUDIENCES.map((t) => (
                    <Toggle key={t} item={t} value={data.targetAudience} onToggle={toggleIn("targetAudience")} />
                  ))}
                </div>
              </Field>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-accent/40 bg-secondary p-4">
                <div className="flex gap-3">
                  <Globe className="mt-0.5 h-5 w-5 text-rose-gold" />
                  <div>
                    <p className="font-semibold">Solicitar sitio web</p>
                    <p className="text-sm text-muted-foreground">
                      Sitio corporativo y comercial con catálogo de servicios, Google Maps, WhatsApp, widget de
                      accesibilidad WCAG 2.1 AA y add-ons opcionales.
                    </p>
                  </div>
                </div>
                <Switch checked={data.wantsWeb} onCheckedChange={(v) => set("wantsWeb", v)} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <Field label="¿Tiene dominio propio?">
                <RadioGroup
                  className="flex gap-6"
                  value={data.hasDomain ? "si" : "no"}
                  onValueChange={(v) => set("hasDomain", v === "si")}
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="si" id="dom-si" />
                    <Label htmlFor="dom-si">Sí</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="no" id="dom-no" />
                    <Label htmlFor="dom-no">No</Label>
                  </div>
                </RadioGroup>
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
                <Field label="Paleta de colores">
                  <Input value={data.colorPalette} onChange={(e) => set("colorPalette", e.target.value)} placeholder="Rosa Gold y Blanco / Negro Mate y Dorado" />
                </Field>
              </div>
              <Field label="Tono de marca">
                <div className="flex flex-wrap gap-2">
                  {BRAND_TONES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => set("brandTone", t)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                        data.brandTone === t
                          ? "border-transparent bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground",
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {SPECIALTIES.map((s) => (
                <label
                  key={s.label}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-accent"
                >
                  <Checkbox
                    checked={data.specialties.includes(s.label)}
                    onCheckedChange={() => toggleIn("specialties")(s.label)}
                  />
                  <span className="text-sm">{s.label}</span>
                </label>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <Field label="Add-ons web">
                <div className="flex flex-wrap gap-2">
                  {WEB_ADDONS.map((a) => (
                    <Toggle key={a} item={a} value={data.addons} onToggle={toggleIn("addons")} />
                  ))}
                </div>
              </Field>
              <Field label="Pasarelas de pago / abonos">
                <div className="flex flex-wrap gap-2">
                  {PAYMENT_GATEWAYS.map((a) => (
                    <Toggle key={a} item={a} value={data.gateways} onToggle={toggleIn("gateways")} />
                  ))}
                </div>
              </Field>
              <Field label="Módulos de IA">
                <div className="flex flex-wrap gap-2">
                  {AI_MODULES.map((a) => (
                    <Toggle key={a} item={a} value={data.aiModules} onToggle={toggleIn("aiModules")} />
                  ))}
                </div>
              </Field>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-accent/40 bg-secondary p-4">
                <div className="flex gap-3">
                  <Cpu className="mt-0.5 h-5 w-5 text-rose-gold" />
                  <div>
                    <p className="font-semibold">Solicitar Automatización Operativa</p>
                    <p className="text-sm text-muted-foreground">
                      Diagnóstico de cuellos de botella y roadmap modular por fases: SII, Pago de Comisiones a
                      Estilistas, Fintoc, Inventario de Insumos, Previred.
                    </p>
                  </div>
                </div>
                <Switch checked={data.wantsAutomation} onCheckedChange={(v) => set("wantsAutomation", v)} />
              </div>
              {data.wantsAutomation && (
                <div className="grid gap-3">
                  {AUTOMATION_PROCESSES.map((p) => (
                    <label
                      key={p}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-accent"
                    >
                      <Checkbox
                        checked={data.automations.includes(p)}
                        onCheckedChange={() => toggleIn("automations")(p)}
                      />
                      <span className="text-sm">{p}</span>
                    </label>
                  ))}
                </div>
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
