"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([apiFetch<Category[]>("/api/categories"), apiFetch<Product[]>("/api/products")])
      .then(([c, p]) => { setCategories(c); setProducts(p); })
      .catch(e => toast.error(e instanceof Error ? e.message : "Cannot load home page"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <section className="hero-section">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">SimpleShopSystem</h1>
        <p className="max-w-2xl text-lg text-slate-300 mb-6">
          Browse products publicly, create an account, add items to cart, checkout, and track your orders.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/search" className="btn-primary">Start Shopping</Link>
          <Link href="/auth/register" className="btn-outline">Create Account</Link>
        </div>
      </section>

      <h2 className="section-title">Categories</h2>
      {loading ? <p className="text-center py-8">Loading...</p> : (
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {categories.map(c => (
            <Link key={c.id} href={`/category/${c.id}`} className="card-gradient hover:border-blue-300 transform hover:-translate-y-1 transition-transform">
              <h3 className="font-semibold text-lg mb-2">{c.name}</h3>
              <p className="text-sm text-slate-500">{c.description}</p>
            </Link>
          ))}
        </div>
      )}

      <h2 className="section-title">Latest Products</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  );
}
