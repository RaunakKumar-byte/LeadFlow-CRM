
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  title: string;
  description?: string;
  status: string;
  source?: string;
  customerId: string;
  customer: Customer;
  createdAt: string;
  updatedAt: string;
}
