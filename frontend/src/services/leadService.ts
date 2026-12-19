
import api from "./api";
import type { Lead } from "../types/lead";

export interface LeadInput {
  title: string;
  description?: string;
  status?: string;
  source?: string;
  customerId: string;
}

export interface LeadListResponse {
  success: boolean;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data: Lead[];
}

export const leadService = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }) => api.get<LeadListResponse>("/leads", { params }),

  getById: (id: string) =>
    api.get(`/leads/${id}`),

  create: (data: LeadInput) =>
    api.post("/leads", data),

  update: (id: string, data: Partial<LeadInput>) =>
    api.put(`/leads/${id}`, data),

  delete: (id: string) =>
    api.delete(`/leads/${id}`)
};
