
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Users } from "lucide-react";

import { customerService } from "../services/customerService";
import type { Customer } from "../types/customer";

import CustomerForm from "../components/customers/CustomerForm";
import CustomerTable from "../components/customers/CustomerTable";
import CustomerDetails from "../components/customers/CustomerDetails";

import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [refreshKey, setRefreshKey] = useState(0);

  const [modalType, setModalType] = useState<
    "create" | "edit" | "view" | null
  >(null);

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  // FETCH CUSTOMERS
  useEffect(() => {
    let ignore = false;

    const loadCustomers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await customerService.getAll();

        if (!ignore) {
          setCustomers(response.data.data);
        }
      } catch (err) {
        console.error(err);

        if (!ignore) {
          setError("Failed to load customers. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadCustomers();

    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  // SEARCH AND FILTER CUSTOMERS
  const filteredCustomers = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return customers.filter((customer) => {
      return (
        customer.name.toLowerCase().includes(searchText) ||
        customer.email.toLowerCase().includes(searchText) ||
        (customer.company || "").toLowerCase().includes(searchText) ||
        (customer.phone || "").toLowerCase().includes(searchText)
      );
    });
  }, [customers, search]);

  // PAGINATION
  const total = filteredCustomers.length;
  const totalPages = Math.ceil(total / limit);

  const paginatedCustomers = filteredCustomers.slice(
    (page - 1) * limit,
    page * limit
  );

  // CREATE / UPDATE CUSTOMER
  const handleSubmit = async (data: {
    name: string;
    email: string;
    phone: string;
    company: string;
  }) => {
    if (modalType === "edit" && selectedCustomer) {
      await customerService.update(selectedCustomer.id, data);
    } else {
      await customerService.create(data);
    }

    setModalType(null);
    setSelectedCustomer(null);
    setPage(1);
    setRefreshKey((prev) => prev + 1);
  };

  // DELETE CUSTOMER
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer? Associated leads may also be deleted."
    );

    if (!confirmed) return;

    try {
      await customerService.delete(id);

      if (selectedCustomer?.id === id) {
        setSelectedCustomer(null);
        setModalType(null);
      }

      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      console.error(err);
      alert("Failed to delete customer.");
    }
  };

  // OPEN MODAL
  const openModal = (
    type: "create" | "edit" | "view",
    customer?: Customer
  ) => {
    setSelectedCustomer(customer || null);
    setModalType(type);
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your customer information and relationships.
          </p>
        </div>

        <button
          onClick={() => openModal("create")}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {/* CUSTOMER SUMMARY */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <Users size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Customers
            </p>
            <h2 className="text-2xl font-bold text-gray-900">
              {customers.length}
            </h2>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search by name, email, phone or company..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* CUSTOMER TABLE */}
      <CustomerTable
        customers={paginatedCustomers}
        loading={loading}
        onView={(customer) => openModal("view", customer)}
        onEdit={(customer) => openModal("edit", customer)}
        onDelete={handleDelete}
      />

      {/* PAGINATION */}
      {!loading && !error && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          itemName="customers"
          onPageChange={setPage}
          onLimitChange={(newLimit) => {
            setLimit(newLimit);
            setPage(1);
          }}
        />
      )}

      {/* CREATE / EDIT / VIEW MODAL */}
      <Modal
        isOpen={modalType !== null}
        title={
          modalType === "create"
            ? "Add New Customer"
            : modalType === "edit"
              ? "Edit Customer"
              : "Customer Details"
        }
        onClose={() => {
          setModalType(null);
          setSelectedCustomer(null);
        }}
      >
        {modalType === "create" && (
          <CustomerForm onSubmit={handleSubmit} />
        )}

        {modalType === "edit" && selectedCustomer && (
          <CustomerForm
            initialData={selectedCustomer}
            onSubmit={handleSubmit}
            onCancel={() => setModalType(null)}
          />
        )}

        {modalType === "view" && selectedCustomer && (
          <CustomerDetails customer={selectedCustomer} />
        )}
      </Modal>
    </div>
  );
}
