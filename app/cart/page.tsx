"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ConfirmButton } from "@/components/ConfirmButton";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch, formatCurrency } from "@/lib/api";
import type { Cart } from "@/lib/types";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const router = useRouter();

  async function load() { setCart(await apiFetch<Cart>("/api/cart")); }
  useEffect(() => { load().catch(e => toast.error(e.message)); }, []);

  async function update(id: number, quantity: number) {
    try { setCart(await apiFetch<Cart>(`/api/cart/items/${id}`, { method: "PUT", body: JSON.stringify({ quantity }) })); toast.success("Cart updated"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Update failed"); }
  }
  async function remove(id: number) {
    try { setCart(await apiFetch<Cart>(`/api/cart/items/${id}`, { method: "DELETE" })); toast.success("Item removed"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Remove failed"); }
  }
  async function checkout() {
    try { const order = await apiFetch<{ id: number }>("/api/orders/checkout", { method: "POST" }); toast.success("Order placed"); router.push(`/orders/${order.id}`); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Checkout failed"); }
  }

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Cart</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        <div className="card-gradient overflow-x-auto">
          {!cart ? <p className="text-center py-8">Loading...</p> : cart.items.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-slate-500 text-lg">Your cart is empty.</p>
              <Link href="/" className="btn-primary mt-6 inline-block">Continue shopping</Link>
            </div>
          ) : (
            <>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 font-semibold text-slate-700">Product</th>
                    <th className="font-semibold text-slate-700">Unit price</th>
                    <th className="font-semibold text-slate-700">Quantity</th>
                    <th className="font-semibold text-slate-700">Subtotal</th>
                    <th className="font-semibold text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map(i => (
                    <tr key={i.id} className="border-b border-slate-100 last:border-0">
                      <td className="py-4 font-medium text-slate-800">{i.productName}</td>
                      <td className="text-slate-600">{formatCurrency(i.unitPrice)}</td>
                      <td>
                        <input 
                          type="number" 
                          min="1" 
                          max={i.stockQuantity} 
                          value={i.quantity} 
                          onChange={e => update(i.id, Number(e.target.value))} 
                          className="input max-w-24" 
                        />
                      </td>
                      <td className="font-semibold text-blue-600">{formatCurrency(i.lineSubtotal)}</td>
                      <td>
                        <ConfirmButton 
                          message="Remove this item?" 
                          onConfirm={() => remove(i.id)} 
                          className="btn-secondary text-xs py-1.5"
                        >
                          Remove
                        </ConfirmButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
                <p className="text-xl font-bold">Total: <span className="text-blue-600">{formatCurrency(cart.total)}</span></p>
                <ConfirmButton 
                  message="Place order now?" 
                  onConfirm={checkout} 
                  className="btn-primary"
                >
                  Checkout
                </ConfirmButton>
              </div>
            </>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
