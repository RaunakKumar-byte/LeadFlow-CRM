
import api from "./api";
import type { Customer } from "../types/customer";

// Data required to create or update a customer
export interface CustomerInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

interface CustomerListResponse {
  success: boolean;
  count: number;
  data: Customer[];
}

interface SingleCustomerResponse {
  success: boolean;
  data: Customer;
}

export const customerService = {
  // GET all customers
  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }) =>
    api.get<CustomerListResponse>("/customers", { params }),

  // GET customer by ID
  getById: (id: string) =>
    api.get<SingleCustomerResponse>(`/customers/${id}`),

  // CREATE customer
  create: (data: CustomerInput) =>
    api.post<SingleCustomerResponse>("/customers", data),

  // UPDATE customer
  update: (id: string, data: Partial<CustomerInput>) =>
    api.put<SingleCustomerResponse>(`/customers/${id}`, data),

  // DELETE customer
  delete: (id: string) =>
    api.delete(`/customers/${id}`)
};
