"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ConfirmButton } from "@/components/ConfirmButton";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";
import type { Category } from "@/lib/types";

export default function ManageCategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  async function load() { setItems(await apiFetch<Category[]>("/api/categories/mine")); }
  useEffect(() => { load().catch(e => toast.error(e.message)); }, []);

  function startEdit(c: Category) { setEditing(c); setName(c.name); setDescription(c.description); setIsActive(c.isActive); }
  function reset() { setEditing(null); setName(""); setDescription(""); setIsActive(true); }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return toast.error("Name is required");
    try {
      if (editing) {
        await apiFetch(`/api/categories/${editing.id}`, { method: "PUT", body: JSON.stringify({ name, description, isActive }) });
        toast.success("Category updated");
      } else {
        await apiFetch("/api/categories", { method: "POST", body: JSON.stringify({ name, description }) });
        toast.success("Category created");
      }
      reset(); await load();
    } catch (err) { toast.error(err instanceof Error ? err.message : "Save failed"); }
  }

  async function remove(id: number) {
    try { await apiFetch(`/api/categories/${id}`, { method: "DELETE" }); toast.success("Category deleted"); await load(); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Delete failed"); }
  }

  return (
    <ProtectedRoute>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Category Management</h1>
          <Link href="/" className="btn-outline">← Home</Link>
        </div>
        
        <div className="card-gradient mt-6">
          <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Category" : "Add New Category"}</h2>
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
            <input className="input" placeholder="Category name" value={name} onChange={e => setName(e.target.value)} />
            <input className="input md:col-span-2" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
            {editing && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} className="rounded" /> 
                Active
              </label>
            )}
            <button className="btn-primary">{editing ? "Update" : "Create"}</button>
            {editing && (
              <button type="button" onClick={reset} className="btn-secondary col-span-full md:col-span-1">
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card-gradient mt-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">All Categories</h2>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 font-semibold text-slate-700">Name</th>
                <th className="font-semibold text-slate-700">Description</th>
                <th className="font-semibold text-slate-700">Status</th>
                <th className="font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(c => (
                <tr key={c.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-800">{c.name}</td>
                  <td className="text-slate-600">{c.description}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${c.isActive ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="flex gap-2 py-2">
                    <button onClick={() => startEdit(c)} className="btn-secondary text-xs py-1.5">Edit</button>
                    <ConfirmButton message="Delete this category?" onConfirm={() => remove(c.id)} className="text-xs py-1.5">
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
