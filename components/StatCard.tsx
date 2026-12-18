import type { IconType } from "react-icons";

export default function StatCard({ label, value, icon: Icon, tone = "text-brand-600" }: { label: string; value: number | string; icon: IconType; tone?: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-white p-5 shadow-sm">
      <div className={`rounded-lg bg-slate-100 p-3 text-2xl ${tone}`}><Icon /></div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}
