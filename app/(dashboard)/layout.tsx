import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

// Layout partagé par toutes les pages du tableau de bord
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:pl-[178px]">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-col">
        <Topbar />
        <main className="flex-1 p-6 md:p-6">{children}</main>
      </div>
    </div>
  );
}
