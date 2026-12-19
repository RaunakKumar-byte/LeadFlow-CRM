
import {
  Eye,
  Pencil,
  Trash2
} from "lucide-react";

import type { Lead } from "../../types/lead";

interface LeadTableProps {
  leads: Lead[];
  loading: boolean;
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

const getStatusStyle = (status: string) => {
  const styles: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-700",
    CONTACTED: "bg-yellow-100 text-yellow-700",
    QUALIFIED: "bg-purple-100 text-purple-700",
    CONVERTED: "bg-green-100 text-green-700",
    LOST: "bg-red-100 text-red-700"
  };

  return styles[status] || "bg-gray-100 text-gray-700";
};

const LeadTable = ({
  leads,
  loading,
  onView,
  onEdit,
  onDelete
}: LeadTableProps) => {

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-500">
        Loading leads...
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <p className="font-medium text-gray-700">No leads found</p>
        <p className="mt-1 text-sm text-gray-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[850px] text-left text-sm">

        <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4 font-semibold">Lead</th>
            <th className="px-5 py-4 font-semibold">Customer</th>
            <th className="px-5 py-4 font-semibold">Source</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Created</th>
            <th className="px-5 py-4 text-center font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-gray-50">

              <td className="px-5 py-4">
                <p className="font-medium text-gray-800">
                  {lead.title}
                </p>
                <p className="mt-1 max-w-[220px] truncate text-xs text-gray-500">
                  {lead.description || "No description"}
                </p>
              </td>

              <td className="px-5 py-4">
                <p className="font-medium text-gray-700">
                  {lead.customer?.name || "Unknown"}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {lead.customer?.email || ""}
                </p>
              </td>

              <td className="px-5 py-4 text-gray-600">
                {lead.source || "—"}
              </td>

              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                    lead.status
                  )}`}
                >
                  {lead.status}
                </span>
              </td>

              <td className="px-5 py-4 text-gray-500">
                {new Date(lead.createdAt).toLocaleDateString()}
              </td>

              <td className="px-5 py-4">
                <div className="flex items-center justify-center gap-2">

                  <button
                    type="button"
                    title="View lead"
                    onClick={() => onView(lead)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    type="button"
                    title="Edit lead"
                    onClick={() => onEdit(lead)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-yellow-50 hover:text-yellow-600"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    title="Delete lead"
                    onClick={() => onDelete(lead)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default LeadTable;
