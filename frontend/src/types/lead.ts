
import type { Customer } from "./customer";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "CONVERTED"
  | "LOST";

export interface Lead {
  id: string;
  title: string;
  description?: string | null;
  status: LeadStatus;
  source?: string | null;
  customerId: string;
  customer: Customer;
  createdAt: string;
  updatedAt: string;
}
