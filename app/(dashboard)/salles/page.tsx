import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import { salles } from "@/lib/data";

export default function SallesPage() {
  return (
    <>
      <PageHeader title="Salles de formation" subtitle="Salles, filières et ordinateurs affectés" />
      <DataTable head={["Salle", "Filière", "Ordinateurs affectés", "Apprenants"]} rows={salles.map((s) => [s.nom, s.filiere, s.ordinateurs, s.apprenants])} />
    </>
  );
}
