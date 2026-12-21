import type { ReactNode } from "react";
import BrandLogo from "@/components/BrandLogo";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white md:grid md:grid-cols-[44.5%_55.5%]">
      <aside className="hidden min-h-screen flex-col justify-between bg-[#0f3035] px-12 py-9 text-white md:flex">
        <div>
          <BrandLogo />
          <p className="mt-12 text-[9px] font-bold tracking-[0.03em] text-[#8ac7bc]">
            LE MATÉRIEL AU SERVICE DES TALENTS
          </p>
          <h2 className="mt-7 text-[34px] font-semibold leading-[1.4] tracking-[-0.7px]">
            Moins de suivi manuel.
            <br />
            Plus de possibilités.
          </h2>
          <p className="mt-5 max-w-[390px] text-[13px] leading-5 text-[#b3c9c9]">
            Un espace unique pour accompagner chaque apprenant et garder le cap sur votre parc informatique.
          </p>
          <section className="mt-[82px] max-w-[394px] rounded-xl bg-[#1a4449] px-5 py-5">
            <h3 className="text-[12px] font-semibold">Votre campus, en un coup d’œil</h3>
            <div className="mt-8 grid grid-cols-2">
              <div>
                <p className="text-[34px] font-semibold leading-none">84</p>
                <p className="mt-2 text-[10px] text-[#a9c1c2]">ordinateurs suivis</p>
              </div>
              <div>
                <p className="text-[34px] font-semibold leading-none text-[#62d7b4]">3</p>
                <p className="mt-2 text-[10px] text-[#a9c1c2]">salles de formation</p>
              </div>
            </div>
            <div className="mt-7 h-[6px] overflow-hidden rounded-full bg-[#315a5c]">
              <div className="h-full w-[91%] rounded-full bg-[#60d9b4]" />
            </div>
            <p className="mt-3 text-[9px] text-[#a9c1c2]">Un suivi fiable, du prêt à la restitution.</p>
          </section>
        </div>
        <p className="text-[9px] text-[#a9c1c2]">
          Développement Web&nbsp; · &nbsp;Marketing Digital&nbsp; · &nbsp;Digital Creator
        </p>
      </aside>

      <section className="flex min-h-screen flex-col items-center justify-between px-6 py-12 md:px-12 lg:px-20">
        <div className="w-full max-w-[424px] flex-1 pt-6 md:pt-[66px]">{children}</div>
        <p className="w-full max-w-[424px] pt-10 text-[9px] text-[#8a9da1]">
          École 241&nbsp; · &nbsp;Accès sécurisé
        </p>
      </section>
    </main>
  );
}
