
"use client";

import { useState } from "react";

const products = [
  { id: 1, name: "Classic Watch", category: "Accessories", price: 4500, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 2, name: "Wireless Headphones", category: "Electronics", price: 6500, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 3, name: "Leather Handbag", category: "Fashion", price: 5500, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
  { id: 4, name: "Modern Lamp", category: "Home", price: 3500, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
  { id: 5, name: "Running Shoes", category: "Fashion", price: 7000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 6, name: "Skincare Set", category: "Beauty", price: 2800, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <p className="text-[#c6a15b] uppercase tracking-[4px] text-sm">
          Discover our collection
        </p>

        <h1 className="text-4xl font-bold mt-3 mb-8">
          All <span className="text-[#c6a15b]">Products</span>
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 p-3 rounded bg-[#181818] border border-[#444] mb-6 outline-none focus:border-[#c6a15b]"
        />

        <div className="flex flex-wrap gap-3 mb-10">
          {["All", "Fashion", "Electronics", "Home", "Beauty", "Accessories"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded border ${
                category === item
                  ? "bg-[#c6a15b] text-black border-[#c6a15b]"
                  : "border-[#555] text-white hover:border-[#c6a15b]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-[#151515] rounded-lg overflow-hidden border border-[#292929]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <p className="text-sm text-[#c6a15b]">{product.category}</p>
                <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
                <p className="text-[#c6a15b] text-lg mt-3">
                  Rs. {product.price.toLocaleString("en-PK")}
                </p>

                <button
                  className="w-full mt-5 bg-[#c6a15b] text-black py-3 rounded font-semibold hover:bg-[#dfbd78]"
                  onClick={() => alert(`${product.name} added to cart!`)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-gray-400 text-center py-16">
            No products found.
          </p>
        )}
      </div>
    </main>
  );
}
