import PageHeader from "@/components/PageHeader";

export default function ParametresPage() {
  const regles = [["Durée de prêt", "7 jours"], ["Heure limite de retour", "17:00"], ["Rappel avant échéance", "1 jour"], ["Canal de relance", "E-mail"]];
  return (
    <>
      <PageHeader title="Paramètres" subtitle="Règles de prêt (lecture seule dans cette version)" />
      <div className="max-w-xl divide-y rounded-xl border bg-white shadow-sm">
        {regles.map(([k, v]) => (
          <div key={k} className="flex justify-between px-5 py-4 text-sm"><span className="text-slate-500">{k}</span><span className="font-medium">{v}</span></div>
        ))}
      </div>
    </>
  );
}
