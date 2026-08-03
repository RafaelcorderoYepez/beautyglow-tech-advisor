import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LogOut, Scissors, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadsProvider, useLeads } from "@/lib/consultancy/store";
import { SurveyPortal } from "@/components/consultancy/SurveyPortal";
import { AdminLoginDialog } from "@/components/consultancy/AdminLogin";
import { AdminDashboard } from "@/components/consultancy/AdminDashboard";
import { RequestDetail } from "@/components/consultancy/RequestDetail";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consultoría Tecnológica para Salones de Belleza | Santiago" },
      {
        name: "description",
        content:
          "Diagnóstico digital y propuesta comercial para peluquerías, barberías y centros de belleza en Santiago: web WCAG 2.1 AA, agendamiento, pagos y automatización SII.",
      },
      { property: "og:title", content: "Consultoría Tecnológica para Salones de Belleza" },
      {
        property: "og:description",
        content:
          "Solicite su diagnóstico y propuesta: sitio web, agendamiento online, pasarelas de pago y automatización operativa para salones en Chile.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function AdminArea({ onExit }: { onExit: () => void }) {
  const { leads } = useLeads();
  const [selected, setSelected] = useState<string | null>(null);
  const lead = leads.find((l) => l.id === selected) ?? null;

  return (
    <>
      <header className="no-print border-b border-border bg-slate-header text-slate-header-foreground">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div>
            <h1 className="font-display text-xl">Panel Consultor</h1>
            <p className="text-sm opacity-70">Revisión de diagnósticos para Salones y Peluquerías</p>
          </div>
          <Button variant="secondary" onClick={onExit}>
            <LogOut className="h-4 w-4" /> Cerrar sesión
          </Button>
        </div>
        <div className="gold-rule h-0.5 w-full" />
      </header>
      {lead ? (
        <RequestDetail key={lead.id} lead={lead} onBack={() => setSelected(null)} />
      ) : (
        <AdminDashboard onOpen={setSelected} />
      )}
    </>
  );
}

function Index() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <LeadsProvider>
      <main className="min-h-screen bg-background">
        {isAdmin ? (
          <AdminArea onExit={() => setIsAdmin(false)} />
        ) : (
          <div className="surface-grid min-h-screen">
            <header className="border-b border-border bg-ink text-ink-foreground">
              <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-copper text-copper-foreground">
                    <Scissors className="h-5 w-5" />
                  </span>
                  <div>
                    <h1 className="font-display text-xl">Consultoría Tecnológica</h1>
                    <p className="text-sm opacity-70">Para Salones de Belleza y Peluquerías</p>
                  </div>
                </div>
                <Button variant="secondary" onClick={() => setLoginOpen(true)}>
                  <ShieldCheck className="h-4 w-4" /> Admin
                </Button>
              </div>
              <div className="gold-rule h-0.5 w-full" />
            </header>
            <SurveyPortal />
          </div>

        )}
        <AdminLoginDialog
          open={loginOpen}
          onOpenChange={setLoginOpen}
          onLogin={() => {
            setLoginOpen(false);
            setIsAdmin(true);
          }}
        />
      </main>
    </LeadsProvider>
  );
}
