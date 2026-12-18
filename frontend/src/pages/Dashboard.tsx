
import { useEffect, useState } from "react";
import {
  Target,
  Users,
  TrendingUp,
  CircleDollarSign
} from "lucide-react";

import api from "../services/api";
import type { Lead } from "../types";

import StatCard from "../components/dashboard/StatCard";
import LeadsTable from "../components/dashboard/LeadsTable";

function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    customers: 0,
    qualified: 0,
    converted: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          leadsRes,
          customersRes,
          qualifiedRes,
          convertedRes
        ] = await Promise.all([
          api.get("/leads"),
          api.get("/customers"),
          api.get("/leads?status=QUALIFIED&limit=1"),
          api.get("/leads?status=CONVERTED&limit=1")
        ]);

        setLeads(leadsRes.data.data);

        setStats({
          totalLeads: leadsRes.data.pagination.total,
          customers: customersRes.data.count,
          qualified: qualifiedRes.data.pagination.total,
          converted: convertedRes.data.pagination.total
        });

        setError("");
      } catch (err) {
        console.error("Dashboard API error:", err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div>
      {/* STATISTICS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        <StatCard
          title="Total Leads"
          value={stats.totalLeads}
          icon={Target}
        />

        <StatCard
          title="Customers"
          value={stats.customers}
          icon={Users}
        />

        <StatCard
          title="Qualified Leads"
          value={stats.qualified}
          icon={TrendingUp}
        />

        <StatCard
          title="Converted Leads"
          value={stats.converted}
          icon={CircleDollarSign}
        />

      </section>

      {/* LEADS TABLE */}
      <LeadsTable
        leads={leads}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default Dashboard;
