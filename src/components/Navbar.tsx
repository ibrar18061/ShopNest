
"use client";

import Link from "next/link";
import { ShoppingBag, UserRound, Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Categories", href: "/categories" },
    { name: "My Orders", href: "/orders" },
  ];

  return (
    <nav className="bg-[#090909] text-white border-b border-[#c6a15b]/30">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <Link href="/" className="text-2xl font-bold text-[#c6a15b]">
          ShopNest
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#c6a15b] transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-5">
          <Link href="/wishlist" aria-label="Wishlist">
            <Heart className="hover:text-[#c6a15b]" />
          </Link>

          <Link href="/cart" aria-label="Shopping cart">
            <ShoppingBag className="hover:text-[#c6a15b]" />
          </Link>

          <Link href="/login" aria-label="Login">
            <UserRound className="hover:text-[#c6a15b]" />
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="hover:text-[#c6a15b]"
            >
              {link.name}
            </Link>
          ))}

          <Link href="/cart" onClick={() => setMenuOpen(false)}>
            Shopping Cart
          </Link>

          <Link href="/wishlist" onClick={() => setMenuOpen(false)}>
            Wishlist
          </Link>

          <Link href="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
