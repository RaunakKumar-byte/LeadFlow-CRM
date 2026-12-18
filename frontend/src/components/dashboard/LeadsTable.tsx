
import type { Lead } from "../../types";

interface LeadsTableProps {
  leads: Lead[];
  loading: boolean;
  error: string;
}

function LeadsTable({ leads, loading, error }: LeadsTableProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5">
        <h3 className="font-bold text-lg">Recent Leads</h3>
        <p className="text-sm text-slate-500">
          Manage your latest sales opportunities
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Lead Title</th>
              <th className="p-4">Company</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="p-6 text-center">
                  Loading leads...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={4} className="p-6 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-6 text-center">
                  No leads found.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="border-t hover:bg-slate-50">
                  <td className="p-4 font-medium">
                    {lead.customer?.name || "Unknown"}
                  </td>

                  <td className="p-4">{lead.title}</td>

                  <td className="p-4">
                    {lead.customer?.company || "-"}
                  </td>

                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LeadsTable;
