import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import PasswordInput from "@/components/PasswordInput";

export default function LoginPage() {
  return (
    <AuthShell>
      <p className="text-[9px] font-bold text-[#0b856c]">GESTION DES EMPRUNTS</p>
      <h1 className="mt-6 text-[25px] font-semibold tracking-[-0.4px] text-[#203c42]">
        Bienvenue dans votre espace
      </h1>
      <p className="mt-2 text-[11px] text-[#7b8f94]">Connectez-vous avec votre compte École 241.</p>

      <div className="mt-11 space-y-6">
        <label className="block text-[10px] font-semibold text-[#29434a]">
          Adresse e-mail professionnelle
          <input
            className="auth-input"
            type="email"
            autoComplete="username"
            placeholder="nadia.minko@ecole241.org"
          />
        </label>

        <label className="block text-[10px] font-semibold text-[#29434a]">
          Mot de passe
          <PasswordInput />
        </label>

        <div className="flex items-center justify-between text-[9px] text-[#758a8e]">
          <label className="flex items-center gap-2">
            <input className="h-3 w-3 accent-[#0b856c]" type="checkbox" defaultChecked />
            Rester connecté
          </label>
          <Link className="font-semibold text-[#0b856c] hover:underline" href="/forgot-password">
            Mot de passe oublié ?
          </Link>
        </div>
        <Link
          className="flex h-9 w-full items-center justify-center rounded-md bg-[#0b856c] text-[10px] font-semibold text-white transition hover:bg-[#08745e]"
          href="/dashboard"
        >
          Se connecter <span className="ml-1">→</span>
        </Link>
      </div>

      <p className="mt-5 text-center text-[9px] text-[#7b8f94]">
        Accès réservé au personnel autorisé de l’École 241.
      </p>

      <div className="mt-12 rounded-md bg-[#f1f4f5] px-4 py-4">
        <p className="text-[9px] font-semibold text-[#29434a]">Un accès sécurisé, un suivi responsable</p>
        <p className="mt-2 text-[9px] leading-4 text-[#71868b]">
          Vos actions sont enregistrées pour garantir la traçabilité du matériel.
        </p>
      </div>
    </AuthShell>
  );
}
