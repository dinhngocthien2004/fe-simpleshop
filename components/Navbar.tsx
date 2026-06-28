"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useState } from "react";

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    router.push("/");
  }

  const navLinks = [
    { href: "/search", label: "Search", auth: false },
    { href: "/dashboard", label: "Dashboard", auth: true },
    { href: "/manage/categories", label: "Categories", auth: true },
    { href: "/manage/products", label: "Products", auth: true },
    { href: "/orders", label: "Orders", auth: true },
    { href: "/cart", label: "Cart", auth: true, icon: true },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          SimpleShop
        </Link>
        
        <button 
          className="md:hidden btn-secondary p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`${mobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row flex-wrap items-center gap-3 w-full md:w-auto text-sm`}>
          {navLinks.map(link => {
            if (link.auth && !user) return null;
            if (!link.auth && user) return null;
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className="hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.icon ? <span className="inline-flex items-center gap-1"><ShoppingCart size={16} /> {link.label}</span> : link.label}
              </Link>
            );
          })}
          
          <div className="flex flex-wrap items-center gap-3">
            {!user ? (
              <>
                <Link href="/auth/login" className="btn-secondary">Login</Link>
                <Link href="/auth/register" className="btn-primary">Register</Link>
              </>
            ) : (
              <>
                <span className="rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 px-3 py-1.5 text-sm font-medium text-blue-700">
                  {user.name} ({user.role})
                </span>
                <button onClick={handleLogout} className="btn-secondary">Logout</button>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
