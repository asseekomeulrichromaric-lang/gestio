import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import { ordinateurs } from "@/lib/data";

export default function ParcPage() {
  return (
    <>
      <PageHeader title="Parc informatique" subtitle="Liste des ordinateurs et de leur disponibilité" />
      <DataTable head={["Code", "Marque", "Modèle", "Salle", "État"]} rows={ordinateurs.map((o) => [o.code, o.marque, o.modele, o.salle, <Badge key={o.code} text={o.etat} />])} />
    </>
  );
}
