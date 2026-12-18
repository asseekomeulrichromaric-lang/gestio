import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import { emprunts } from "@/lib/data";

export default function RetardsPage() {
  const retards = emprunts.filter((e) => e.statut === "En retard");
  return (
    <>
      <PageHeader title="Retards et relances" subtitle="Emprunts dont la date de retour est dépassée" />
      <DataTable head={["N°", "Apprenant", "Ordinateur", "Retour prévu", "Statut"]} rows={retards.map((e) => [e.id, e.apprenant, e.ordinateur, e.retourPrevu, <Badge key={e.id} text={e.statut} />])} />
    </>
  );
}
