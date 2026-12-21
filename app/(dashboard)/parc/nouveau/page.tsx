"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function NewComputerPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("La sauvegarde sera disponible lorsque la base de données sera branchée.");
  }

  return (
    <div className="space-y-4">
      <div className="text-[9px] font-semibold tracking-wide text-[#71858a]">
        ESPACE CAMPUS <span className="px-1 text-[#aab8ba]">/</span> PARC INFORMATIQUE
      </div>
      <div>
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.4px] text-[#203c42]">Ajouter un ordinateur</h1>
        <p className="mt-1 text-[11px] text-[#829397]">Parc informatique&nbsp; / &nbsp;Nouvel ordinateur</p>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(230px,0.9fr)]">
        <form className="rounded-lg border border-[#e1e8ea] bg-white p-5 md:p-6" onSubmit={handleSubmit}>
          <h2 className="text-[13px] font-semibold text-[#29434a]">Informations du matériel</h2>
          <p className="mt-1 text-[9px] text-[#829397]">Les champs marqués d’un * sont obligatoires.</p>

          <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <label className="block text-[9px] font-semibold text-[#29434a]">
              Code d’inventaire *
              <input className="inventory-input" defaultValue="E241-PC-085" required />
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a]">
              Numéro de série *
              <input className="inventory-input" defaultValue="DL-5420-0085" required />
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a]">
              Marque *
              <select className="inventory-input" defaultValue="Dell" required>
                <option>Dell</option>
                <option>HP</option>
                <option>Lenovo</option>
                <option>Autre</option>
              </select>
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a]">
              Modèle *
              <input className="inventory-input" defaultValue="Latitude 5420" required />
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a]">
              Salle d’affectation *
              <select className="inventory-input" defaultValue="Développement Web" required>
                <option>Développement Web</option>
                <option>Marketing Digital</option>
                <option>Digital Creator</option>
              </select>
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a]">
              État physique initial *
              <select className="inventory-input" defaultValue="Bon état" required>
                <option>Bon état</option>
                <option>Clavier à réparer</option>
                <option>Écran à réparer</option>
                <option>Autre défaut</option>
              </select>
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a] sm:col-span-2">
              Configuration
              <input className="inventory-input" defaultValue="Intel Core i5 · 16 Go RAM · SSD 256 Go" />
            </label>
            <label className="block text-[9px] font-semibold text-[#29434a] sm:col-span-2">
              Observations
              <input className="inventory-input" defaultValue="Chargeur fourni. Aucun défaut constaté." />
            </label>
          </div>

          {notice && <p className="mt-5 text-[10px] text-[#9b6325]" role="status">{notice}</p>}
          <div className="mt-8 flex items-center justify-between gap-4">
            <Link className="inline-flex h-[34px] items-center rounded-md border border-[#dfe7e9] px-6 text-[9px] font-semibold text-[#50676d] hover:bg-[#f7f9f9]" href="/parc">
              Annuler
            </Link>
            <button className="h-[34px] rounded-md bg-[#0b856c] px-7 text-[9px] font-semibold text-white hover:bg-[#08745e]" type="submit">
              Enregistrer l’ordinateur
            </button>
          </div>
        </form>

        <aside>
          <div className="min-h-[203px] rounded-lg bg-[#0f3035] p-5 text-white">
            <h2 className="text-[13px] font-semibold">Un inventaire fiable</h2>
            <ol className="mt-7 space-y-4 text-[10px] text-[#b3c9c9]">
              <li><span className="mr-3 text-[#60d9b4]">01</span>Un code unique par ordinateur</li>
              <li><span className="mr-3 text-[#60d9b4]">02</span>Une salle d’affectation obligatoire</li>
              <li><span className="mr-3 text-[#60d9b4]">03</span>Le matériel en panne reste indisponible</li>
            </ol>
          </div>
          <p className="mt-6 pl-4 text-[10px] font-semibold text-[#0b856c]">Statut initial : disponible</p>
        </aside>
      </div>

      <footer className="flex justify-between pt-4 text-[8px] text-[#829397]">
        <span>École 241 · Gestion du matériel</span>
        <span>Données de démonstration&nbsp; • &nbsp;21 novembre 2026</span>
      </footer>
    </div>
  );
}
