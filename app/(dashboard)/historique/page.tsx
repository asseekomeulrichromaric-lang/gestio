import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import { mouvements } from "@/lib/data";

export default function HistoriquePage() {
  return (
    <>
      <PageHeader title="Historique des mouvements" subtitle="Emprunts, restitutions et maintenances" />
      <DataTable head={["Date", "Type", "Détail", "Auteur"]} rows={mouvements.map((m) => [m.date, m.type, m.detail, m.auteur])} />
    </>
  );
}
