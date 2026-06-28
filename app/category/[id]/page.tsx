"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ProductCard } from "@/components/ProductCard";
import { apiFetch } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    Promise.all([
      apiFetch<Category>(`/api/categories/${params.id}`),
      apiFetch<Product[]>(`/api/products/category/${params.id}`)
    ]).then(([c, p]) => { setCategory(c); setProducts(p); })
      .catch(e => toast.error(e instanceof Error ? e.message : "Cannot load category"));
  }, [params.id]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="hero-section py-8 flex-1 mr-4">
          <h1 className="text-3xl font-bold">{category?.name || "Loading..."}</h1>
          <p className="mt-2 max-w-2xl text-slate-300">{category?.description}</p>
        </div>
        <Link href="/" className="btn-outline self-start mt-2">← Home</Link>
      </div>
      
      <h2 className="section-title">Products in Category</h2>
      {products.length === 0 ? (
        <div className="card-gradient text-center py-16">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-slate-500 text-lg">No active products in this category.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
