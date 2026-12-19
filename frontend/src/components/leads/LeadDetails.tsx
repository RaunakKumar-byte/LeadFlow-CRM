
import type { Lead } from "../../types/lead";

interface LeadDetailsProps {
  lead: Lead;
}

const LeadDetails = ({ lead }: LeadDetailsProps) => {
  const details = [
    { label: "Lead ID", value: lead.id },
    { label: "Lead Title", value: lead.title },
    { label: "Description", value: lead.description || "No description" },
    { label: "Customer Name", value: lead.customer?.name || "Unknown" },
    { label: "Customer Email", value: lead.customer?.email || "—" },
    { label: "Customer Phone", value: lead.customer?.phone || "—" },
    { label: "Company", value: lead.customer?.company || "—" },
    { label: "Source", value: lead.source || "—" },
    { label: "Status", value: lead.status },
    {
      label: "Created At",
      value: new Date(lead.createdAt).toLocaleString()
    },
    {
      label: "Last Updated",
      value: new Date(lead.updatedAt).toLocaleString()
    }
  ];

  const statusColors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-700",
    CONTACTED: "bg-yellow-100 text-yellow-700",
    QUALIFIED: "bg-purple-100 text-purple-700",
    CONVERTED: "bg-green-100 text-green-700",
    LOST: "bg-red-100 text-red-700"
  };

  return (
    <div className="space-y-4">

      <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
        <div>
          <p className="text-xs text-gray-500">Lead Status</p>

          <span
            className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              statusColors[lead.status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {lead.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-gray-100 p-3"
          >
            <p className="mb-1 text-xs font-medium text-gray-500">
              {item.label}
            </p>

            <p className="break-words text-sm font-medium text-gray-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default LeadDetails;
