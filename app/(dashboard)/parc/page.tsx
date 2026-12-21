"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiChevronDown, FiDownload, FiPlus, FiSearch } from "react-icons/fi";

type Computer = {
  code: string;
  room: string;
  condition: string;
  availability: "Disponible" | "Emprunté" | "Maintenance";
};

const computers: Computer[] = [
  { code: "E241-PC-024 · Dell Latitude 5420", room: "Développement Web", condition: "Bon état", availability: "Emprunté" },
  { code: "E241-PC-025 · HP ProBook 440", room: "Développement Web", condition: "Bon état", availability: "Disponible" },
  { code: "E241-PC-011 · Lenovo ThinkPad T14", room: "Marketing Digital", condition: "Bon état", availability: "Disponible" },
  { code: "E241-PC-038 · Dell Latitude 5420", room: "Digital Creator", condition: "Clavier à réparer", availability: "Maintenance" },
  { code: "E241-PC-052 · HP ProBook 440", room: "Marketing Digital", condition: "Bon état", availability: "Emprunté" },
  { code: "E241-PC-063 · Lenovo ThinkPad T14", room: "Digital Creator", condition: "Bon état", availability: "Emprunté" },
];

const availabilityStyle: Record<Computer["availability"], string> = {
  Disponible: "bg-[#dcf3ec] text-[#13866e]",
  Emprunté: "bg-[#e6eefb] text-[#5275af]",
  Maintenance: "bg-[#fff0dc] text-[#ad6d1b]",
};

function StatCard({ label, value, highlighted = false }: { label: string; value: number; highlighted?: boolean }) {
  return (
    <div className={`rounded-md border px-3.5 py-3 ${highlighted ? "border-[#d7eee6] bg-[#e1f3ed]" : "border-[#e2e9eb] bg-white"}`}>
      <p className="text-[10px] text-[#71858a]">{label}</p>
      <p className="mt-1 text-[14px] font-semibold leading-none text-[#29434a]">{value}</p>
    </div>
  );
}

export default function ParcPage() {
  const [query, setQuery] = useState("");
  const [room, setRoom] = useState("Toutes les salles");
  const [availability, setAvailability] = useState("Tous les états");

  const filteredComputers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr");
    return computers.filter((computer) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${computer.code} ${computer.room} ${computer.condition}`.toLocaleLowerCase("fr").includes(normalizedQuery);
      const matchesRoom = room === "Toutes les salles" || computer.room === room;
      const matchesAvailability = availability === "Tous les états" || computer.availability === availability;
      return matchesQuery && matchesRoom && matchesAvailability;
    });
  }, [availability, query, room]);

  function exportInventory() {
    const rows = [
      ["Identifiant / modèle", "Salle", "État physique", "Disponibilité"],
      ...filteredComputers.map((computer) => [computer.code, computer.room, computer.condition, computer.availability]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "parc-informatique.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="space-y-4">
      <div className="text-[9px] font-semibold tracking-wide text-[#71858a]">
        ESPACE CAMPUS <span className="px-1 text-[#aab8ba]">/</span> GESTION
      </div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.4px] text-[#203c42]">Parc informatique</h1>
          <p className="mt-1 text-[11px] text-[#7b8f94]">84 ordinateurs inventoriés dans les trois salles de formation.</p>
        </div>
        <Link className="inline-flex h-[34px] items-center gap-2 rounded-md bg-[#0b856c] px-4 text-[10px] font-semibold text-white hover:bg-[#08745e]" href="/parc/nouveau">
          <FiPlus /> Ajouter un ordinateur
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard highlighted label="Tous les ordinateurs" value={84} />
        <StatCard label="Disponibles" value={22} />
        <StatCard label="Empruntés" value={54} />
        <StatCard label="Maintenance" value={8} />
      </div>

      <div className="grid gap-3 md:grid-cols-[1.7fr_0.9fr_0.9fr]">
        <label className="relative block">
          <span className="sr-only">Rechercher un ordinateur</span>
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-[#91a2a5]" />
          <input
            className="h-[36px] w-full rounded-md border border-[#dfe7e9] bg-white pl-9 pr-3 text-[10px] outline-none focus:border-[#0b856c]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Code, marque ou numéro de série..."
            type="search"
            value={query}
          />
        </label>
        <label className="relative block">
          <span className="sr-only">Filtrer par salle</span>
          <select className="h-[36px] w-full appearance-none rounded-md border border-[#dfe7e9] bg-white px-3 pr-8 text-[10px] outline-none focus:border-[#0b856c]" onChange={(event) => setRoom(event.target.value)} value={room}>
            <option>Toutes les salles</option>
            <option>Développement Web</option>
            <option>Marketing Digital</option>
            <option>Digital Creator</option>
          </select>
          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#819397]" />
        </label>
        <label className="relative block">
          <span className="sr-only">Filtrer par état</span>
          <select className="h-[36px] w-full appearance-none rounded-md border border-[#dfe7e9] bg-white px-3 pr-8 text-[10px] outline-none focus:border-[#0b856c]" onChange={(event) => setAvailability(event.target.value)} value={availability}>
            <option>Tous les états</option>
            <option>Disponible</option>
            <option>Emprunté</option>
            <option>Maintenance</option>
          </select>
          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#819397]" />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold text-[#29434a]">{filteredComputers.length === computers.length ? "84 ordinateurs" : `${filteredComputers.length} ordinateurs`}</p>
        <button className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-[#0b856c] hover:underline" onClick={exportInventory} type="button">
          <FiDownload /> Exporter le parc
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#dfe7e9] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead className="bg-[#f0f4f5] text-[8px] font-semibold uppercase text-[#758a8e]">
              <tr>
                <th className="px-4 py-3">Identifiant / modèle</th>
                <th className="px-4 py-3">Salle</th>
                <th className="px-4 py-3">État physique</th>
                <th className="px-4 py-3">Disponibilité</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e7edef] text-[9px] text-[#71858a]">
              {filteredComputers.map((computer) => (
                <tr className="h-[45px] hover:bg-[#fafcfc]" key={computer.code}>
                  <td className="px-4 font-semibold text-[#29434a]">{computer.code}</td>
                  <td className="px-4">{computer.room}</td>
                  <td className="px-4">{computer.condition}</td>
                  <td className="px-4">
                    <span className={`inline-flex rounded px-2 py-1 text-[8px] font-semibold ${availabilityStyle[computer.availability]}`}>
                      {computer.availability}
                    </span>
                  </td>
                  <td className="px-4"><button className="text-[#71858a] hover:text-[#0b856c]" type="button">Voir la fiche →</button></td>
                </tr>
              ))}
              {filteredComputers.length === 0 && (
                <tr><td className="px-4 py-8 text-center" colSpan={5}>Aucun ordinateur ne correspond à ces filtres.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex h-11 items-center justify-between border-t border-[#e7edef] px-4 text-[8px] text-[#839599]">
          <span>1–{filteredComputers.length} éléments affichés</span>
          <div className="flex items-center gap-3">
            <button className="text-[#8b9b9e]" disabled type="button">Précédent</button>
            <button aria-current="page" className="font-semibold text-[#29434a]" type="button">1</button>
            <button className="text-[#71858a]" type="button">2</button>
            <button className="font-medium text-[#71858a]" type="button">Suivant →</button>
          </div>
        </div>
      </div>

      <footer className="flex justify-between pt-4 text-[8px] text-[#829397]">
        <span>École 241 · Gestion du matériel</span>
        <span>Données de démonstration&nbsp; • &nbsp;21 novembre 2026</span>
      </footer>
    </div>
  );
}
