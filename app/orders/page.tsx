"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch, formatCurrency } from "@/lib/api";
import type { Order } from "@/lib/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => { apiFetch<Order[]>("/api/orders").then(setOrders).catch(e => toast.error(e.message)); }, []);
  
  const statusColors: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700",
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-indigo-100 text-indigo-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700"
  };

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Order History</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        <div className="card-gradient mt-6 overflow-x-auto">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-slate-500 text-lg">No orders yet.</p>
              <Link href="/" className="btn-primary mt-6 inline-block">Start shopping</Link>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 font-semibold text-slate-700">Order</th>
                  <th className="font-semibold text-slate-700">Date</th>
                  <th className="font-semibold text-slate-700">Status</th>
                  <th className="font-semibold text-slate-700">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-4">
                      <Link className="font-medium text-blue-600 hover:underline" href={`/orders/${o.id}`}>
                        #{o.id}
                      </Link>
                    </td>
                    <td className="text-slate-600">{new Date(o.orderDate).toLocaleString()}</td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[o.status] || "bg-slate-100 text-slate-700"}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="font-semibold text-blue-600">{formatCurrency(o.totalAmount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
