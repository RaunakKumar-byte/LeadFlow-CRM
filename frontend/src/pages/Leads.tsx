
import { useEffect, useState } from "react";
import { Plus, Users } from "lucide-react";

import { leadService } from "../services/leadService";
import type { Lead, LeadStatus } from "../types/lead";

import LeadTable from "../components/leads/LeadTable";
import LeadForm from "../components/leads/LeadForm";
import LeadFilters from "../components/leads/LeadFilters";
import LeadDetails from "../components/leads/LeadDetails";

import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";

const Leads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Refresh data after CRUD operations
  const [refreshKey, setRefreshKey] = useState(0);

  // Modal management
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<
    "create" | "edit" | "view"
  >("create");

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Fetch leads
  useEffect(() => {
    let ignore = false;

    const loadLeads = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await leadService.getAll({
          page,
          limit,
          search: search.trim() || undefined,
          status: status || undefined
        });

        if (!ignore) {
          setLeads(response.data.data);
          setTotal(response.data.pagination.total);
          setTotalPages(response.data.pagination.totalPages);
        }
      } catch (err) {
        console.error("Failed to fetch leads:", err);

        if (!ignore) {
          setError(
            "Unable to load leads. Please check your backend connection."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadLeads();

    return () => {
      ignore = true;
    };
  }, [page, limit, search, status, refreshKey]);

  // Open create modal
  const handleCreate = () => {
    setSelectedLead(null);
    setModalMode("create");
    setModalOpen(true);
  };

  // Open edit modal
  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead);
    setModalMode("edit");
    setModalOpen(true);
  };

  // Open view modal
  const handleView = (lead: Lead) => {
    setSelectedLead(lead);
    setModalMode("view");
    setModalOpen(true);
  };

  // Create or update lead
  const handleSubmit = async (data: {
    title: string;
    description: string;
    status: LeadStatus;
    source: string;
    customerId: string;
  }) => {
    if (modalMode === "edit" && selectedLead) {
      await leadService.update(selectedLead.id, data);
    } else {
      await leadService.create(data);
    }

    setModalOpen(false);
    setSelectedLead(null);

    setRefreshKey((previous) => previous + 1);
  };

  // Delete lead
  const handleDelete = async (lead: Lead) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${lead.title}"?`
    );

    if (!confirmed) return;

    try {
      await leadService.delete(lead.id);

      if (leads.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      } else {
        setRefreshKey((previous) => previous + 1);
      }
    } catch (err) {
      console.error("Failed to delete lead:", err);
      setError("Failed to delete lead. Please try again.");
    }
  };

  // Search and filter handlers
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  const handleLimitChange = (value: number) => {
    setLimit(value);
    setPage(1);
  };

  // Close modal
  const closeModal = () => {
    setModalOpen(false);
    setSelectedLead(null);
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Leads Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage, track and organize your business leads.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add New Lead
        </button>
      </div>

      {/* Statistics */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <Users size={22} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Leads</p>
            <h2 className="text-2xl font-bold text-gray-800">
              {total}
            </h2>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <LeadFilters
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Leads Table */}
      <LeadTable
        leads={leads}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      {!loading && total > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          onPageChange={setPage}
          onLimitChange={handleLimitChange}
        />
      )}

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        title={
          modalMode === "create"
            ? "Create New Lead"
            : modalMode === "edit"
              ? "Edit Lead"
              : "Lead Details"
        }
        onClose={closeModal}
      >
        {modalMode === "view" && selectedLead ? (
          <LeadDetails lead={selectedLead} />
        ) : (
          <LeadForm
            initialData={
              modalMode === "edit" ? selectedLead : null
            }
            onSubmit={handleSubmit}
            onCancel={closeModal}
          />
        )}
      </Modal>

    </div>
  );
};

export default Leads;
