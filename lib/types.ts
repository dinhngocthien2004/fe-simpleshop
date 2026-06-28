export type User = { id: number; name: string; email: string; role: "Admin" | "User" | string };
export type AuthResponse = { token: string; user: User };

export type Category = {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  ownerId: number;
  ownerName: string;
  createdAt: string;
  productCount: number;
};

export type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string;
  isActive: boolean;
  categoryId: number;
  categoryName: string;
  ownerId: number;
  ownerName: string;
  createdAt: string;
  modifiedAt?: string;
};

export type CartItem = {
  id: number;
  productId: number;
  productName: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  lineSubtotal: number;
  stockQuantity: number;
};

export type Cart = { id: number; items: CartItem[]; total: number };
export type OrderItem = { id: number; productId: number; productName: string; imageUrl?: string; quantity: number; unitPrice: number; lineTotal: number };
export type Order = { id: number; orderDate: string; totalAmount: number; status: string; items: OrderItem[] };
