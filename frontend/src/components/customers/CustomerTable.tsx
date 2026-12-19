
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Customer } from "../../types/customer";

interface CustomerTableProps {
  customers: Customer[];
  loading: boolean;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

export default function CustomerTable({
  customers,
  loading,
  onView,
  onEdit,
  onDelete
}: CustomerTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-500">
        Loading customers...
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-500">
        No customers found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4 font-semibold">Customer</th>
            <th className="px-5 py-4 font-semibold">Company</th>
            <th className="px-5 py-4 font-semibold">Phone</th>
            <th className="px-5 py-4 font-semibold">Created</th>
            <th className="px-5 py-4 text-center font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-gray-50">
              <td className="px-5 py-4">
                <p className="font-medium text-gray-900">
                  {customer.name}
                </p>
                <p className="text-xs text-gray-500">
                  {customer.email}
                </p>
              </td>

              <td className="px-5 py-4 text-gray-600">
                {customer.company || "-"}
              </td>

              <td className="px-5 py-4 text-gray-600">
                {customer.phone || "-"}
              </td>

              <td className="px-5 py-4 text-gray-600">
                {new Date(customer.createdAt).toLocaleDateString()}
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onView(customer)}
                    title="View customer"
                    className="text-gray-500 hover:text-blue-600"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => onEdit(customer)}
                    title="Edit customer"
                    className="text-gray-500 hover:text-green-600"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(customer.id)}
                    title="Delete customer"
                    className="text-gray-500 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
