"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { apiFetch, formatCurrency } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Cart, Product } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    apiFetch<Product>(`/api/products/${params.id}`).then(setProduct)
      .catch(e => toast.error(e instanceof Error ? e.message : "Cannot load product"));
  }, [params.id]);

  async function addToCart() {
    if (!user || !product) return toast.error("Please login to add items to cart");
    try {
      await apiFetch<Cart>("/api/cart/items", { method: "POST", body: JSON.stringify({ productId: product.id, quantity }) });
      toast.success("Added to cart");
    } catch (e) { toast.error(e instanceof Error ? e.message : "Cannot add to cart"); }
  }

  if (!product) return (
    <main className="mx-auto max-w-7xl p-6 flex items-center justify-center min-h-[60vh]">
      <p className="text-slate-500">Loading...</p>
    </main>
  );

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-2">
      <div className="flex items-center justify-between mb-4 md:col-span-2">
        <p className="text-sm text-slate-500">{product.categoryName}</p>
        <Link href="/" className="btn-outline">← Home</Link>
      </div>
      <div className="aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-sm">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            <span className="text-8xl">📦</span>
          </div>
        )}
      </div>
      <section className="card-gradient flex flex-col">
        <h1 className="mt-2 text-3xl font-bold text-slate-800">{product.name}</h1>
        <p className="mt-4 whitespace-pre-wrap text-slate-600 flex-1">{product.description || "No description available."}</p>
        <div className="mt-6">
          <p className="text-3xl font-bold text-blue-600">{formatCurrency(product.price)}</p>
          <p className="mt-2 text-slate-500">Stock: <span className="font-medium">{product.stockQuantity} units</span></p>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600">Qty:</label>
            <input 
              type="number" 
              min={1} 
              max={product.stockQuantity} 
              value={quantity} 
              onChange={e => setQuantity(Number(e.target.value))} 
              className="input max-w-20 text-center" 
            />
          </div>
          <button 
            onClick={addToCart} 
            disabled={product.stockQuantity <= 0} 
            className="btn-primary flex-1 disabled:from-slate-400 disabled:to-slate-500"
          >
            {product.stockQuantity <= 0 ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </section>
    </main>
  );
}
