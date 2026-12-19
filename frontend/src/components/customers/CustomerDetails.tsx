
import type { Customer } from "../../types/customer";

interface CustomerDetailsProps {
  customer: Customer;
}

export default function CustomerDetails({
  customer
}: CustomerDetailsProps) {
  const details = [
    { label: "Customer ID", value: customer.id },
    { label: "Full Name", value: customer.name },
    { label: "Email Address", value: customer.email },
    { label: "Phone Number", value: customer.phone || "Not provided" },
    { label: "Company", value: customer.company || "Not provided" },
    {
      label: "Created At",
      value: new Date(customer.createdAt).toLocaleString()
    }
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
          {customer.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {customer.name}
          </h2>
          <p className="text-sm text-gray-500">
            {customer.email}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-gray-200 p-4"
          >
            <p className="mb-1 text-xs font-medium uppercase text-gray-500">
              {item.label}
            </p>

            <p className="break-all text-sm font-medium text-gray-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
