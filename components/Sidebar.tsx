"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import {
  FiClock,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMonitor,
  FiRepeat,
  FiSettings,
  FiUsers,
} from "react-icons/fi";

const items = [
  { href: "/dashboard", label: "Vue d’ensemble", icon: FiGrid },
  { href: "/parc", label: "Ordinateurs", icon: FiMonitor },
  { href: "/apprenants", label: "Apprenants", icon: FiUsers },
  { href: "/salles", label: "Salles", icon: FiHome },
  { href: "/emprunts", label: "Emprunts", icon: FiRepeat },
  { href: "/retards", label: "Retards", icon: FiClock, badge: "6" },
  { href: "/historique", label: "Historique", icon: FiRepeat },
  { href: "/utilisateurs", label: "Utilisateurs", icon: FiUsers },
  { href: "/parametres", label: "Paramètres", icon: FiSettings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[178px] flex-col bg-[#0f3035] text-white md:flex">
      <div className="flex h-[59px] items-center justify-between border-b border-white/[0.08] px-3">
        <Link className="flex items-center" href="/dashboard">
          <BrandLogo size="compact" />
        </Link>
        <button aria-label="Réduire le menu" className="text-[#a9c1c2]" type="button">
          <span className="text-sm">◧</span>
        </button>
      </div>

      <p className="border-b border-white/[0.08] px-5 py-4 text-[8px] font-semibold tracking-wide text-[#91aeb0]">
        GESTION DU MATÉRIEL
      </p>
      <p className="px-5 pb-2 pt-5 text-[8px] font-semibold text-[#91aeb0]">ESPACE DE TRAVAIL</p>

      <nav className="flex-1 space-y-1 px-[10px]">
        {items.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || (href === "/parc" && pathname.startsWith("/parc/"));
          return (
            <Link
              key={href}
              href={href}
              className={`flex h-[34px] items-center gap-3 rounded-md px-3 text-[10px] transition ${
                active ? "bg-[#1d5b55] font-semibold text-white" : "text-[#b8cccd] hover:bg-white/[0.07]"
              }`}
            >
              <Icon className="shrink-0 text-[14px]" />
              <span className="min-w-0 flex-1 truncate">{label}</span>
              {badge && (
                <span className="rounded bg-[#f7d8c6] px-1.5 py-0.5 text-[8px] font-semibold text-[#a75f43]">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center justify-between border-t border-white/[0.12] px-4 py-4">
        <div>
          <p className="text-[9px] font-semibold">Responsable Campus</p>
          <p className="mt-1 text-[9px] text-[#a9c1c2]">Nadia Minko</p>
        </div>
        <Link aria-label="Se déconnecter" className="text-[#a9c1c2] hover:text-white" href="/login">
          <FiLogOut size={14} />
        </Link>
      </div>
    </aside>
  );
}
