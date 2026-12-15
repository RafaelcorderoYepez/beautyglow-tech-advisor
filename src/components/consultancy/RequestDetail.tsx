import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Download, Mail, Save } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { MarkdownView } from "./MarkdownView";
import { useLeads } from "@/lib/consultancy/store";
import { CLP, computeTotals } from "@/lib/consultancy/pricing";
import { buildBlueprint, buildPrd, buildProposal } from "@/lib/consultancy/markdown";
import { SPECIALTIES } from "@/lib/consultancy/constants";
import type { Lead, Pricing } from "@/lib/consultancy/types";

import { printProposal } from "@/lib/proposal-document";
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-bold uppercase tracking-wider text-rose-gold">{title}</h4>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value || "—"}</span>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  if (!items.length) return <p className="text-sm text-muted-foreground">Sin selección</p>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <Badge key={i} variant="secondary" className="font-normal">
          {i}
        </Badge>
      ))}
    </div>
  );
}

const priceFields: { key: keyof Pricing; label: string }[] = [
  { key: "webBase", label: "Base sitio web" },
  { key: "perSpecialty", label: "Por especialidad" },
  { key: "perAutomation", label: "Por automatización" },
  { key: "perAiModule", label: "Por módulo IA" },
  { key: "perGateway", label: "Pasarela de pagos" },
  { key: "perAddon", label: "Por add-on web" },
  { key: "perOther", label: "Por ítem «Otros»" },
];

export function RequestDetail({ lead, onBack }: { lead: Lead; onBack: () => void }) {
  const { updateLead } = useLeads();
  const [draft, setDraft] = useState<Lead>(lead);
  const s = draft.survey;

  const { lines, subtotal, discount, total, retainer } = useMemo(() => computeTotals(draft), [draft]);
  const prd = useMemo(() => buildPrd(draft), [draft]);
  const blueprint = useMemo(() => buildBlueprint(draft), [draft]);
  const proposal = useMemo(() => buildProposal(draft), [draft]);

  const [docTab, setDocTab] = useState("prd");
  const printCurrentDoc = () => {
    const byTab: Record<string, { title: string; md: string }> = {
      prd: { title: "Website PRD", md: prd },
      blueprint: { title: "Automation Blueprint", md: blueprint },
      proposal: { title: "Propuesta Comercial", md: proposal },
    };
    const d = byTab[docTab] ?? byTab["proposal"]!;
    printProposal({ title: d.title, markdown: d.md, sector: "salones_belleza", clientName: s.businessName });
  };

  const setPricing = (patch: Partial<Pricing>) =>
    setDraft((d) => ({ ...d, pricing: { ...d.pricing, ...patch } }));

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiado al portapapeles`);
  };

  const save = () => {
    updateLead(draft.id, { ...draft, status: draft.status === "Nuevo" ? "En Revisión" : draft.status });
    toast.success("Cambios guardados");
  };

  const sendEmail = () => {
    updateLead(draft.id, { ...draft, status: "Enviado" });
    const subject = `Propuesta comercial — ${s.businessName || "su salón"}`;
    const body = `Estimado/a ${s.contactName},\n\nAdjuntamos el resumen de la propuesta comercial.\n\nTotal proyecto: ${CLP(
      total,
    )}\nRetainer mensual: ${CLP(retainer)}\nCondiciones: ${draft.paymentTerms}\n\nSaludos cordiales,\nEquipo de Consultoría Tecnológica`;
    window.location.href = `mailto:${s.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const grouped = SPECIALTIES.filter((sp) => s.specialties.includes(sp.label));
  const otherSpecialties = s.specialties.filter((x) => x === "Otros" || x.startsWith("Otros:"));

  return (
    <div className="mx-auto w-full max-w-[1500px] px-4 py-6">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} aria-label="Volver a la lista">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="font-display text-2xl">Salón: {s.businessName || "—"}</h1>
            <p className="text-sm text-muted-foreground">
              {s.contactName} — {s.contactEmail}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={save}>
            <Save className="h-4 w-4" /> Guardar
          </Button>
          <Button variant="outline" onClick={printCurrentDoc}>
            <Download className="h-4 w-4" /> Descargar PDF
          </Button>
          <Button onClick={sendEmail}>
            <Mail className="h-4 w-4" /> Aprobar y enviar propuesta
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[35%_1fr]">
        {/* LEFT */}
        <div className="no-print space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="font-display text-lg">Diagnóstico del Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <Section title="1.1 Contacto">
                <Row label="Nombre" value={s.contactName} />
                <Row label="Email" value={s.contactEmail} />
                <Row label="Teléfono" value={s.contactPhone} />
              </Section>
              <Section title="1.2 Negocio">
                <Row label="Salón" value={s.businessName} />
                <Row label="Razón social" value={s.legalName} />
                <Row label="Dirección" value={s.address} />
                <Row label="Teléfono empresa" value={s.businessPhone} />
                <Row label="Horario" value={s.businessHours} />
                <div className="pt-2">
                  <Chips items={s.targetAudience} />
                </div>
                {s.valueProposition && <p className="pt-2 text-sm text-muted-foreground">{s.valueProposition}</p>}
              </Section>
              {s.wantsWeb && (
                <Section title="1.3 Sitio web & branding">
                  <Row label="Dominio" value={s.hasDomain ? s.domainUrl || "Sí" : "No posee"} />
                  <Row label="Correo corporativo" value={s.companyEmail} />
                  <Row label="Tono de marca" value={s.brandTone} />
                  <Row label="Paleta" value={s.colorPalette} />
                </Section>
              )}
              <Section title="2. Especialidades y servicios">
                <div className="space-y-2">
                  {grouped.length === 0 && otherSpecialties.length === 0 && <p className="text-sm text-muted-foreground">Sin selección</p>}
                  {grouped.map((g) => (
                    <div key={g.label} className="flex items-center gap-2">
                      <Badge className="bg-primary text-primary-foreground">{g.category}</Badge>
                      <span className="text-sm">{g.label}</span>
                    </div>
                  ))}
                  {otherSpecialties.map((o) => (
                    <div key={o} className="flex items-center gap-2">
                      <Badge variant="outline">Otros</Badge>
                      <span className="text-sm">{o.replace(/^Otros:\s*/, "") || "Sin especificar"}</span>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="3. Cuellos de botella y automatización">
                <Chips items={s.wantsAutomation ? s.automations : []} />
              </Section>
              <Section title="4. Features / Pagos / IA">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Add-ons</p>
                  <Chips items={s.addons} />
                  <p className="text-xs font-semibold text-muted-foreground">Pasarelas / abonos</p>
                  <Chips items={s.gateways} />
                  <p className="text-xs font-semibold text-muted-foreground">Módulos IA</p>
                  <Chips items={s.aiModules} />
                </div>
              </Section>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="font-display text-lg">Motor de Precios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {priceFields.map((f) => (
                  <div key={f.key} className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">{f.label}</Label>
                    <Input
                      type="number"
                      value={draft.pricing[f.key] as number}
                      onChange={(e) => setPricing({ [f.key]: Number(e.target.value) } as Partial<Pricing>)}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Descuento aplicado ({draft.pricing.discountPct}%)
                  </Label>
                  <Slider
                    className="mt-2"
                    value={[draft.pricing.discountPct]}
                    max={40}
                    step={1}
                    onValueChange={([v]) => setPricing({ discountPct: v ?? 0 })}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Retainer mensual ({draft.pricing.retainerPct}%)
                  </Label>
                  <Slider
                    className="mt-2"
                    value={[draft.pricing.retainerPct]}
                    max={25}
                    step={1}
                    onValueChange={([v]) => setPricing({ retainerPct: v ?? 0 })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-rose-gold">Overrides por línea</p>
                {lines.map((l) => (
                  <div key={l.key} className="flex items-center gap-2">
                    <span className="flex-1 text-xs text-muted-foreground">
                      {l.label} ×{l.qty}
                    </span>
                    <Input
                      className="w-32"
                      type="number"
                      value={l.total}
                      onChange={(e) =>
                        setPricing({
                          overrides: { ...draft.pricing.overrides, [l.key]: Number(e.target.value) },
                        })
                      }
                    />
                  </div>
                ))}
                {lines.length === 0 && <p className="text-sm text-muted-foreground">Sin ítems seleccionados</p>}
              </div>

              <div className="grid gap-2">
                <div className="flex justify-between rounded-lg bg-secondary px-3 py-2 text-sm">
                  <span>Subtotal</span>
                  <span className="font-semibold">{CLP(subtotal)}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-secondary px-3 py-2 text-sm">
                  <span>Descuento</span>
                  <span className="font-semibold">-{CLP(discount)}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-primary px-3 py-2.5 text-primary-foreground">
                  <span className="font-medium">Total proyecto</span>
                  <span className="font-display text-lg">{CLP(total)}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-accent px-3 py-2.5 text-accent-foreground">
                  <span className="font-medium">Retainer mensual</span>
                  <span className="font-display text-lg">{CLP(retainer)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="font-display text-lg">Notas y Condiciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Términos de pago</Label>
                <Input value={draft.paymentTerms} onChange={(e) => setDraft({ ...draft, paymentTerms: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Observaciones del consultor</Label>
                <Textarea
                  rows={5}
                  value={draft.consultantNotes}
                  onChange={(e) => setDraft({ ...draft, consultantNotes: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT */}
        <Card className="shadow-elegant">
          <CardContent className="p-5">
            <Tabs value={docTab} onValueChange={setDocTab}>
              <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
                <TabsList>
                  <TabsTrigger value="prd">Website PRD</TabsTrigger>
                  <TabsTrigger value="blueprint">Automation Blueprint</TabsTrigger>
                  <TabsTrigger value="proposal">Propuesta Comercial</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="prd" className="animate-in fade-in-50">
                <Button className="no-print mb-4" variant="outline" size="sm" onClick={() => copy(prd, "PRD")}>
                  <Copy className="h-3.5 w-3.5" /> Copiar PRD (.md)
                </Button>
                <MarkdownView markdown={prd} />
              </TabsContent>
              <TabsContent value="blueprint" className="animate-in fade-in-50">
                <Button
                  className="no-print mb-4"
                  variant="outline"
                  size="sm"
                  onClick={() => copy(blueprint, "Blueprint")}
                >
                  <Copy className="h-3.5 w-3.5" /> Copiar Blueprint (.md)
                </Button>
                <MarkdownView markdown={blueprint} />
              </TabsContent>
              <TabsContent value="proposal" className="animate-in fade-in-50">
                <Button
                  className="no-print mb-4"
                  variant="outline"
                  size="sm"
                  onClick={() => copy(proposal, "Propuesta")}
                >
                  <Copy className="h-3.5 w-3.5" /> Copiar Propuesta (.md)
                </Button>
                <MarkdownView markdown={proposal} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
