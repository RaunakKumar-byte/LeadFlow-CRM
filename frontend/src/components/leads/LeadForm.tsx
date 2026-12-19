
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import type { Lead, LeadStatus } from "../../types/lead";
import type { Customer } from "../../types/customer";
import { customerService } from "../../services/customerService";

interface LeadFormProps {
  initialData?: Lead | null;
  onSubmit: (data: {
    title: string;
    description: string;
    status: LeadStatus;
    source: string;
    customerId: string;
  }) => Promise<void>;
  onCancel: () => void;
}

const statuses: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONVERTED",
  "LOST"
];

const LeadForm = ({
  initialData,
  onSubmit,
  onCancel
}: LeadFormProps) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    status: initialData?.status ?? "NEW" as LeadStatus,
    source: initialData?.source ?? "",
    customerId: initialData?.customerId ?? ""
  });

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await customerService.getAll();
        setCustomers(response.data.data);
      } catch {
        setError("Failed to load customers.");
      } finally {
        setLoadingCustomers(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.customerId) {
      setError("Please enter a title and select a customer.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        source: formData.source.trim()
      });
    } catch {
      setError("Failed to save lead. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Lead Title *
        </label>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter lead title"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Customer *
        </label>

        <select
          name="customerId"
          value={formData.customerId}
          onChange={handleChange}
          required
          disabled={loadingCustomers}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
        >
          <option value="">
            {loadingCustomers ? "Loading customers..." : "Select customer"}
          </option>

          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name} ({customer.email})
            </option>
          ))}
        </select>

        {!loadingCustomers && customers.length === 0 && (
          <p className="mt-1 text-xs text-red-500">
            No customers found. Please create a customer first.
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Enter lead description"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Source
          </label>

          <input
            name="source"
            value={formData.source}
            onChange={handleChange}
            placeholder="e.g. Website, Referral"
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting || loadingCustomers || customers.length === 0}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting
            ? "Saving..."
            : initialData
              ? "Update Lead"
              : "Create Lead"}
        </button>
      </div>

    </form>
  );
};

export default LeadForm;
