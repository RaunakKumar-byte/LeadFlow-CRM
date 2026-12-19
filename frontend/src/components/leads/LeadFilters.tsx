
import type { LeadStatus } from "../../types/lead";

interface LeadFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const LeadFilters = ({
  search,
  status,
  onSearchChange,
  onStatusChange
}: LeadFiltersProps) => {
  const statuses: LeadStatus[] = [
    "NEW",
    "CONTACTED",
    "QUALIFIED",
    "CONVERTED",
    "LOST"
  ];

  const clearFilters = () => {
    onSearchChange("");
    onStatusChange("");
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">

      {/* Search */}
      <div className="flex-1">
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search leads by title or description..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* Status Filter */}
      <div className="sm:w-48">
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="">All Statuses</option>

          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Clear Filters */}
      <button
        type="button"
        onClick={clearFilters}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
      >
        Clear Filters
      </button>

    </div>
  );
};

export default LeadFilters;
