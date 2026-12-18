import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import { emprunts } from "@/lib/data";

export default function EmpruntsPage() {
  return (
    <>
      <PageHeader title="Emprunts en cours" subtitle="Ordinateurs actuellement prêtés" />
      <DataTable head={["N°", "Apprenant", "Ordinateur", "Salle", "Sortie", "Retour prévu", "Statut"]} rows={emprunts.map((e) => [e.id, e.apprenant, e.ordinateur, e.salle, e.sortie, e.retourPrevu, <Badge key={e.id} text={e.statut} />])} />
    </>
  );
}
