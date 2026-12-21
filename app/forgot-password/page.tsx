import Link from "next/link";
import AuthShell from "@/components/AuthShell";

export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <p className="text-[9px] font-bold text-[#0b856c]">GESTION DES EMPRUNTS</p>
      <h1 className="mt-6 text-[25px] font-semibold tracking-[-0.4px] text-[#203c42]">
        Mot de passe oublié ?
      </h1>
      <p className="mt-2 text-[11px] leading-5 text-[#7b8f94]">
        Indiquez votre adresse professionnelle pour recevoir un lien de réinitialisation.
      </p>

      <div className="mt-[76px]">
        <label className="block text-[10px] font-semibold text-[#29434a]">
          Adresse e-mail professionnelle
          <input
            className="auth-input"
            type="email"
            autoComplete="email"
            placeholder="nadia.minko@ecole241.org"
          />
        </label>
        <button
          className="mt-9 h-9 w-full rounded-md bg-[#0b856c] text-[10px] font-semibold text-white transition hover:bg-[#08745e]"
          type="button"
        >
          Envoyer le lien de réinitialisation
        </button>
      </div>

      <Link className="mt-6 inline-flex text-[10px] font-semibold text-[#0b856c] hover:underline" href="/login">
        ← Retour à la connexion
      </Link>

      <div className="mt-[68px] rounded-md bg-[#ddf4ec] px-4 py-4 text-[#0b856c]">
        <p className="text-[10px] font-semibold">Consultez votre messagerie</p>
        <p className="mt-2 text-[10px] leading-4">
          Si un compte correspond à cette adresse, un lien valide 30 minutes vous sera envoyé.
        </p>
      </div>

      <p className="mt-10 text-[9px] text-[#7b8f94]">
        Besoin d’aide ? Contactez le Responsable Campus.
      </p>
    </AuthShell>
  );
}
