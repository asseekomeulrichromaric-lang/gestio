import { FiBell, FiChevronDown, FiChevronRight } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-[59px] items-center justify-between border-b border-[#e5ebed] bg-white px-6">
      <div className="flex items-center gap-4 text-[10px]">
        <span className="font-semibold text-[#243e44]">École 241</span>
        <FiChevronRight className="text-[#9babad]" />
        <span className="text-[#7a8e92]">Gestion du matériel</span>
      </div>
      <div className="flex items-center gap-4 text-[#496168]">
        <button className="flex h-8 min-w-[180px] items-center justify-between rounded-md bg-[#f3f6f7] px-3 text-[10px]" type="button">
          Toutes les salles <FiChevronDown className="ml-3 text-[#87999d]" />
        </button>
        <button aria-label="Notifications" className="text-[15px]" type="button">
          <FiBell />
        </button>
        <span className="h-6 border-l border-[#e2e8e9]" />
        <span className="text-[10px] font-semibold">NM</span>
      </div>
    </header>
  );
}
