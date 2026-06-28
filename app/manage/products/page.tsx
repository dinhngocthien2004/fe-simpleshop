"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ConfirmButton } from "@/components/ConfirmButton";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch, formatCurrency } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

export default function ManageProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: "", description: "", price: "0", stockQuantity: "0", imageUrl: "", categoryId: "", isActive: true });

  async function load() {
    const [p, c] = await Promise.all([apiFetch<Product[]>("/api/products/mine"), apiFetch<Category[]>("/api/categories/mine")]);
    setProducts(p); setCategories(c.filter(x => x.isActive || editing?.categoryId === x.id));
  }
  useEffect(() => { load().catch(e => toast.error(e.message)); }, []);

  function setField(key: string, value: string | boolean) { setForm(f => ({ ...f, [key]: value })); }
  function reset() { setEditing(null); setForm({ name: "", description: "", price: "0", stockQuantity: "0", imageUrl: "", categoryId: "", isActive: true }); }
  function startEdit(p: Product) { setEditing(p); setForm({ name: p.name, description: p.description || "", price: String(p.price), stockQuantity: String(p.stockQuantity), imageUrl: p.imageUrl || "", categoryId: String(p.categoryId), isActive: p.isActive }); }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name || !form.categoryId) return toast.error("Name and category are required");
    const payload = { ...form, price: Number(form.price), stockQuantity: Number(form.stockQuantity), categoryId: Number(form.categoryId), imageUrl: form.imageUrl || null };
    try {
      if (editing) { await apiFetch(`/api/products/${editing.id}`, { method: "PUT", body: JSON.stringify(payload) }); toast.success("Product updated"); }
      else { await apiFetch("/api/products", { method: "POST", body: JSON.stringify(payload) }); toast.success("Product created"); }
      reset(); await load();
    } catch (err) { toast.error(err instanceof Error ? err.message : "Save failed"); }
  }

  async function remove(id: number) {
    try { await apiFetch(`/api/products/${id}`, { method: "DELETE" }); toast.success("Product soft-deleted"); await load(); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Delete failed"); }
  }

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Product Management</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        
        <div className="card-gradient mt-6">
          <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Product" : "Add New Product"}</h2>
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
            <input className="input" placeholder="Product name" value={form.name} onChange={e => setField("name", e.target.value)} />
            <select className="input" value={form.categoryId} onChange={e => setField("categoryId", e.target.value)}>
              <option value="">Select category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input className="input" type="number" min="0" placeholder="Price" value={form.price} onChange={e => setField("price", e.target.value)} />
            <input className="input" type="number" min="0" placeholder="Stock" value={form.stockQuantity} onChange={e => setField("stockQuantity", e.target.value)} />
            <input className="input" placeholder="Image URL" value={form.imageUrl} onChange={e => setField("imageUrl", e.target.value)} />
            <textarea className="input md:col-span-3" placeholder="Description" value={form.description} onChange={e => setField("description", e.target.value)} rows={3} />
            {editing && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.isActive} onChange={e => setField("isActive", e.target.checked)} className="rounded" />
                Active
              </label>
            )}
            <button className="btn-primary">{editing ? "Update" : "Create"}</button>
            {editing && (
              <button type="button" onClick={reset} className="btn-secondary">
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card-gradient mt-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">All Products</h2>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 font-semibold text-slate-700">Product</th>
                <th className="font-semibold text-slate-700">Category</th>
                <th className="font-semibold text-slate-700">Price</th>
                <th className="font-semibold text-slate-700">Stock</th>
                <th className="font-semibold text-slate-700">Status</th>
                <th className="font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-800">{p.name}</td>
                  <td className="text-slate-600">{p.categoryName}</td>
                  <td className="text-slate-600">{formatCurrency(p.price)}</td>
                  <td className="text-slate-600">{p.stockQuantity}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.isActive ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="flex gap-2 py-2">
                    <button onClick={() => startEdit(p)} className="btn-secondary text-xs py-1.5">Edit</button>
                    <ConfirmButton message="Soft-delete this product?" onConfirm={() => remove(p.id)} className="text-xs py-1.5">
                      Delete
                    </ConfirmButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </ProtectedRoute>
  );
}
