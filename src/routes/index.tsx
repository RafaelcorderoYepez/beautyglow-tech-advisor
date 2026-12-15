import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LogOut, Scissors, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SurveyHeader, headerButtonClass } from "@/components/survey-kit";
import { LeadsProvider, useLeads } from "@/lib/consultancy/store";
import { SurveyPortal } from "@/components/consultancy/SurveyPortal";
import { ConsultantGate, signOutConsultant } from "@/lib/consultant-auth";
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
      <SurveyHeader
        icon={<Scissors className="size-5" />}
        title="Panel Consultor"
        subtitle="Revisión de diagnósticos para Salones y Peluquerías"
        right={
          <Button variant="outline" size="sm" className={headerButtonClass}
            onClick={() => {
              void signOutConsultant();
              onExit();
            }}
          >
            <LogOut className="size-4" /> Cerrar sesión
          </Button>
        }
      />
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

  return (
    <LeadsProvider>
      <main className="min-h-screen bg-background">
        {isAdmin ? (
          <ConsultantGate onExit={() => setIsAdmin(false)}>
            <AdminArea onExit={() => setIsAdmin(false)} />
          </ConsultantGate>
        ) : (
          <div className="surface-grid min-h-screen">
            <SurveyHeader
              icon={<Scissors className="size-5" />}
              title="Consultoría Tecnológica"
              subtitle="Para Salones de Belleza y Peluquerías"
              right={
                <Button variant="outline" size="sm" className={headerButtonClass} onClick={() => setIsAdmin(true)}>
                  <ShieldCheck className="size-4" /> Admin
                </Button>
              }
            />
            <SurveyPortal />
          </div>

        )}
      </main>
    </LeadsProvider>
  );
}
