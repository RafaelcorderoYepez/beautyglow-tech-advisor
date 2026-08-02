import { Inbox, Send, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLeads } from "@/lib/consultancy/store";
import type { Lead } from "@/lib/consultancy/types";

const statusStyle = (s: Lead["status"]) =>
  s === "Nuevo"
    ? "bg-accent text-accent-foreground"
    : s === "En Revisión"
      ? "bg-secondary text-secondary-foreground"
      : "bg-primary text-primary-foreground";

export function AdminDashboard({ onOpen }: { onOpen: (id: string) => void }) {
  const { leads } = useLeads();
  const stats = [
    { label: "Total leads", value: leads.length, icon: Users },
    { label: "Nuevos", value: leads.filter((l) => l.status === "Nuevo").length, icon: Inbox },
    { label: "Propuestas enviadas", value: leads.filter((l) => l.status === "Enviado").length, icon: Send },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="shadow-soft">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{s.label}</p>
                <p className="font-display text-3xl">{s.value}</p>
              </div>
              <s.icon className="h-8 w-8 text-rose-gold" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa / Salón</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                    Aún no hay diagnósticos recibidos. Complete la encuesta pública para generar uno.
                  </TableCell>
                </TableRow>
              )}
              {leads.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="font-medium">{l.survey.businessName || "—"}</TableCell>
                  <TableCell>
                    <div className="text-sm">{l.survey.contactName || "—"}</div>
                    <div className="text-xs text-muted-foreground">{l.survey.contactEmail}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusStyle(l.status)}>{l.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" onClick={() => onOpen(l.id)}>
                      Revisar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
