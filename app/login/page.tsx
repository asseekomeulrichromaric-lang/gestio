import Link from "next/link";
import { FiMail, FiLock } from "react-icons/fi";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <section className="hidden flex-col justify-between bg-brand-900 p-12 text-white md:flex">
        <p className="text-2xl font-bold">Gesti<span className="text-brand-500">O</span></p>
        <div>
          <h2 className="text-4xl font-semibold leading-tight">Moins de suivi manuel.<br />Plus de possibilités.</h2>
          <p className="mt-4 max-w-md text-emerald-100">Suivez en temps réel les ordinateurs prêtés aux apprenants de l'École 241.</p>
        </div>
        <p className="text-xs text-emerald-200">Ogooué Labs · École 241 · Libreville</p>
      </section>
      <section className="flex items-center justify-center p-8">
        <form className="w-full max-w-sm space-y-5">
          <div>
            <h1 className="text-2xl font-semibold">Connexion</h1>
            <p className="text-sm text-slate-500">Accédez à votre espace de gestion.</p>
          </div>
          <label className="block text-sm">Adresse e-mail professionnelle
            <span className="mt-1 flex items-center gap-2 rounded-lg border bg-white px-3 py-2"><FiMail className="text-slate-400" /><input type="email" placeholder="prenom.nom@ecole241.ga" className="w-full outline-none" /></span>
          </label>
          <label className="block text-sm">Mot de passe
            <span className="mt-1 flex items-center gap-2 rounded-lg border bg-white px-3 py-2"><FiLock className="text-slate-400" /><input type="password" placeholder="••••••••••••" className="w-full outline-none" /></span>
          </label>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" /> Rester connecté</label>
            <a href="#" className="text-brand-600 hover:underline">Mot de passe oublié ?</a>
          </div>
          {/* Version statique : le bouton mène directement au tableau de bord */}
          <Link href="/dashboard" className="block rounded-lg bg-brand-600 py-2.5 text-center font-medium text-white hover:bg-brand-700">Se connecter</Link>
          <p className="text-center text-xs text-slate-400">Version de démonstration : l'authentification sera ajoutée ensuite.</p>
        </form>
      </section>
    </main>
  );
}
