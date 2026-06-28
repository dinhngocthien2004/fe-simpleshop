"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ProductCard } from "@/components/ProductCard";
import { apiFetch } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

export default function SearchPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    apiFetch<Category[]>("/api/categories").then(setCategories);
    runSearch();
  }, []);

  async function runSearch(e?: FormEvent) {
    e?.preventDefault();
    const qs = new URLSearchParams();
    if (name) qs.set("name", name);
    if (categoryId) qs.set("categoryId", categoryId);
    if (minPrice) qs.set("minPrice", minPrice);
    if (maxPrice) qs.set("maxPrice", maxPrice);
    try { setProducts(await apiFetch<Product[]>(`/api/products/search?${qs}`)); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Search failed"); }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title">Search Products</h1>
        <Link href="/" className="btn-outline">← Home</Link>
      </div>
      
      <div className="card-gradient mt-6">
        <form onSubmit={runSearch} className="grid gap-4 md:grid-cols-5">
          <input className="input" placeholder="Product name..." value={name} onChange={e => setName(e.target.value)} />
          <select className="input" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input className="input" type="number" placeholder="Min price" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          <input className="input" type="number" placeholder="Max price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          <button className="btn-primary">Search</button>
        </form>
      </div>

      {products.length === 0 ? (
        <div className="card-gradient text-center py-16 mt-6">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-slate-500 text-lg">No products found. Try adjusting your search.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3 mt-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
