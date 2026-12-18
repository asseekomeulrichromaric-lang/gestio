import Link from "next/link";
import { FiLogOut, FiUser } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3">
      <p className="text-sm text-slate-500">Campus de Libreville</p>
      <div className="flex items-center gap-4 text-sm">
        <span className="flex items-center gap-2"><FiUser /> Responsable campus (démo)</span>
        <Link href="/login" className="flex items-center gap-1 text-slate-500 hover:text-red-600"><FiLogOut /> Quitter</Link>
      </div>
    </header>
  );
}
