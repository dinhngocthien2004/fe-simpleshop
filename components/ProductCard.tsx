"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { apiFetch, formatCurrency } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Cart, Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { user } = useAuth();

  async function addToCart() {
    if (!user) {
      toast.error("Please login to add items to cart");
      return;
    }
    try {
      await apiFetch<Cart>("/api/cart/items", {
        method: "POST",
        body: JSON.stringify({ productId: product.id, quantity: 1 })
      });
      toast.success("Added to cart");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Cannot add to cart");
    }
  }

  return (
    <article className="card-gradient flex flex-col gap-4 group">
      <div className="aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-slate-200">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            <span className="text-4xl">📦</span>
          </div>
        )}
      </div>
      <div className="flex-1">
        <Link href={`/products/${product.id}`} className="text-lg font-semibold text-slate-800 hover:text-blue-600 transition-colors">
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-slate-500">{product.categoryName}</p>
        <p className="mt-3 font-bold text-xl text-blue-600">{formatCurrency(product.price)}</p>
        <p className="mt-1 text-xs text-slate-400">Stock: {product.stockQuantity} units</p>
      </div>
      <button 
        onClick={addToCart} 
        disabled={product.stockQuantity <= 0} 
        className="btn-primary w-full mt-auto disabled:from-slate-400 disabled:to-slate-500"
      >
        {product.stockQuantity <= 0 ? "Out of stock" : "Add to cart"}
      </button>
    </article>
  );
}
