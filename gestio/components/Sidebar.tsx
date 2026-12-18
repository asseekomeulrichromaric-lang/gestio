"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGrid, FiMonitor, FiUsers, FiHome, FiRepeat, FiAlertCircle, FiClock, FiSettings } from "react-icons/fi";

const items = [
  { href: "/dashboard", label: "Tableau de bord", icon: FiGrid },
  { href: "/parc", label: "Parc informatique", icon: FiMonitor },
  { href: "/apprenants", label: "Apprenants", icon: FiUsers },
  { href: "/salles", label: "Salles", icon: FiHome },
  { href: "/emprunts", label: "Emprunts en cours", icon: FiRepeat },
  { href: "/retards", label: "Retards et relances", icon: FiAlertCircle },
  { href: "/historique", label: "Historique", icon: FiClock },
  { href: "/parametres", label: "Paramètres", icon: FiSettings },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-brand-900 text-white md:flex">
      <div className="px-6 py-5 text-xl font-bold tracking-tight">Gesti<span className="text-brand-500">O</span></div>
      <nav className="flex-1 space-y-1 px-3">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${active ? "bg-brand-600 text-white" : "text-emerald-100 hover:bg-white/10"}`}>
              <Icon className="text-lg" /> {label}
            </Link>
          );
        })}
      </nav>
      <p className="px-6 py-4 text-xs text-emerald-200">École 241 · Ogooué Labs</p>
    </aside>
  );
}
