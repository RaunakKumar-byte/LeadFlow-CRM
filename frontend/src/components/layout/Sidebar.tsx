
import {
  LayoutDashboard,
  Users,
  Target,
  Settings
} from "lucide-react";

interface SidebarProps {
  active: string;
  setActive: (page: string) => void;
}

function Sidebar({ active, setActive }: SidebarProps) {
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Leads", icon: Target },
    { name: "Customers", icon: Users },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="w-64 bg-slate-950 text-white p-6 hidden md:flex flex-col min-h-screen">
      <h1 className="text-2xl font-bold mb-10">
        Lead<span className="text-blue-400">Flow</span>
      </h1>

      <p className="text-xs text-slate-500 uppercase mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm ${
                active === item.name
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-slate-800 pt-5">
        <p className="font-medium">Raunak Kumar</p>
        <p className="text-xs text-slate-400">Administrator</p>
      </div>
    </aside>
  );
}

export default Sidebar;
