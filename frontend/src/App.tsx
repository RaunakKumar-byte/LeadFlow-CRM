
import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Customers from "./pages/Customers";

function App() {
  const [active, setActive] = useState("Dashboard");

  const renderPage = () => {
    switch (active) {
      case "Dashboard":
        return <Dashboard />;

      case "Leads":
        return <Leads />;

      case "Customers":
        return <Customers />;

      case "Settings":
        return (
          <div className="bg-white p-6 rounded-xl border">
            Settings coming soon.
          </div>
        );

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800">

      <Sidebar
        active={active}
        setActive={setActive}
      />

      <main className="flex-1 p-5 md:p-8 min-w-0">

        <Header title={active} />

        {renderPage()}

        <footer className="text-center text-xs text-slate-400 mt-8">
          LeadFlow CRM © 2026. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default App;
