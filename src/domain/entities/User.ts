export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'customer';
  createdAt: string;
  updatedAt: string;
}
