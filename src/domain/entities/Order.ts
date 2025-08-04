export interface Order {
  id: string;
  productId: string;
  userId: string;
  quantity: number;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  deliveryPartnerId?: string; // Optional: assigned delivery partner
}
