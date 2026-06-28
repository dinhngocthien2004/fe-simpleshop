"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch, formatCurrency } from "@/lib/api";
import type { Order } from "@/lib/types";

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  
  const statusColors: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700",
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-indigo-100 text-indigo-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700"
  };

  useEffect(() => { apiFetch<Order>(`/api/orders/${params.id}`).then(setOrder).catch(e => toast.error(e.message)); }, [params.id]);
  
  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Order #{order?.id}</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        {!order ? (
          <p className="text-center py-16">Loading...</p>
        ) : (
          <div className="card-gradient mt-6">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div>
                <span className="text-slate-500 text-sm">Date:</span>
                <p className="font-medium">{new Date(order.orderDate).toLocaleString()}</p>
              </div>
              <div>
                <span className="text-slate-500 text-sm">Status:</span>
                <span className={`ml-2 px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || "bg-slate-100 text-slate-700"}`}>
                  {order.status}
                </span>
              </div>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 font-semibold text-slate-700">Product</th>
                  <th className="font-semibold text-slate-700">Unit price</th>
                  <th className="font-semibold text-slate-700">Quantity</th>
                  <th className="font-semibold text-slate-700">Line total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map(i => (
                  <tr key={i.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-4 font-medium text-slate-800">{i.productName}</td>
                    <td className="text-slate-600">{formatCurrency(i.unitPrice)}</td>
                    <td className="text-slate-600">{i.quantity}</td>
                    <td className="font-semibold text-blue-600">{formatCurrency(i.lineTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-6 pt-4 border-t border-slate-200">
              <p className="text-right text-xl font-bold">Total: <span className="text-blue-600">{formatCurrency(order.totalAmount)}</span></p>
            </div>
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
