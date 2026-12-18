import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import { apprenants } from "@/lib/data";

export default function ApprenantsPage() {
  return (
    <>
      <PageHeader title="Apprenants" subtitle="Apprenants inscrits et situation d'emprunt (noms fictifs)" />
      <DataTable head={["Matricule", "Nom", "Filière", "Salle", "Emprunt"]} rows={apprenants.map((a) => [a.matricule, a.nom, a.filiere, a.salle, <Badge key={a.matricule} text={a.emprunt ? "Emprunté" : "Disponible"} />])} />
    </>
  );
}
