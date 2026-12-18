import { FiMonitor, FiCheckCircle, FiRepeat, FiTool, FiAlertCircle } from "react-icons/fi";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import { stats, salles, mouvements } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Votre campus, en temps réel" subtitle="Vue d'ensemble du parc informatique (données de démonstration)" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Ordinateurs" value={stats.total} icon={FiMonitor} />
        <StatCard label="Disponibles" value={stats.disponibles} icon={FiCheckCircle} />
        <StatCard label="Empruntés" value={stats.empruntes} icon={FiRepeat} tone="text-blue-600" />
        <StatCard label="En maintenance" value={stats.maintenance} icon={FiTool} tone="text-amber-600" />
        <StatCard label="En retard" value={stats.retards} icon={FiAlertCircle} tone="text-red-600" />
      </div>
      <h2 className="mb-3 mt-8 font-semibold">Répartition par salle</h2>
      <DataTable head={["Salle", "Filière", "Ordinateurs", "Apprenants"]} rows={salles.map((s) => [s.nom, s.filiere, s.ordinateurs, s.apprenants])} />
      <h2 className="mb-3 mt-8 font-semibold">Derniers mouvements</h2>
      <DataTable head={["Date", "Type", "Détail", "Auteur"]} rows={mouvements.map((m) => [m.date, m.type, m.detail, m.auteur])} />
    </>
  );
}
