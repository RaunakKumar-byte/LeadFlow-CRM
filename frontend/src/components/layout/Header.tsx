
import { Bell } from "lucide-react";

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  return (
    <header className="flex justify-between items-center gap-4 mb-8">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">
          Welcome back! Here's your CRM overview.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-3 bg-white rounded-lg border">
          <Bell size={19} />
        </button>

        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
          RK
        </div>
      </div>
    </header>
  );
}

export default Header;
