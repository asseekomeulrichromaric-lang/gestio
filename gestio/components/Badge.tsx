const tones: Record<string, string> = {
  "Disponible": "bg-emerald-100 text-emerald-700",
  "Emprunté": "bg-blue-100 text-blue-700",
  "Maintenance": "bg-amber-100 text-amber-700",
  "À jour": "bg-emerald-100 text-emerald-700",
  "En retard": "bg-red-100 text-red-700",
  "Clôturé": "bg-slate-200 text-slate-600",
};
export default function Badge({ text }: { text: string }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[text] ?? "bg-slate-100 text-slate-700"}`}>{text}</span>;
}
