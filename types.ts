
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface ServiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface ServiceOrder {
  id: string;
  orderNumber: string;
  studentId: string;
  studentName: string;
  clientName: string;
  clientDocument: string;
  clientPhone: string;
  equipment: string;
  problemDescription: string;
  technicalReport: string;
  items: ServiceItem[];
  status: 'PENDING' | 'APPROVED' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  totalValue: number;
}
