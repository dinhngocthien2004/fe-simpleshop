"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Category, Product, Order } from "@/lib/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    Promise.all([
      apiFetch<Category[]>("/api/categories/mine"),
      apiFetch<Product[]>("/api/products/mine"),
      apiFetch<Order[]>("/api/orders")
    ]).then(([c, p, o]) => { setCategories(c); setProducts(p); setOrders(o); }).catch(() => {});
  }, []);

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Dashboard</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card-gradient text-center">
            <div className="text-5xl mb-2">📁</div>
            <p className="text-sm text-slate-500 uppercase tracking-wide">Categories</p>
            <p className="text-4xl font-bold text-blue-600 mt-1">{categories.length}</p>
          </div>
          <div className="card-gradient text-center">
            <div className="text-5xl mb-2">📦</div>
            <p className="text-sm text-slate-500 uppercase tracking-wide">Products</p>
            <p className="text-4xl font-bold text-green-600 mt-1">{products.length}</p>
          </div>
          <div className="card-gradient text-center">
            <div className="text-5xl mb-2">🛒</div>
            <p className="text-sm text-slate-500 uppercase tracking-wide">Orders</p>
            <p className="text-4xl font-bold text-indigo-600 mt-1">{orders.length}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <Link href="/manage/categories" className="btn-primary">Manage categories</Link>
          <Link href="/manage/products" className="btn-secondary">Manage products</Link>
          <Link href="/orders" className="btn-outline">View orders</Link>
        </div>
      </main>
    </ProtectedRoute>
  );
}
