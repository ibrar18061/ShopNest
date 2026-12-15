
"use client";

import { useState } from "react";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

const initialProducts = [
  {
    id: 1,
    name: "Classic Watch",
    category: "Accessories",
    price: 4500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 6500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 3,
    name: "Leather Handbag",
    category: "Fashion",
    price: 5500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
  },
];

export default function WishlistPage() {
  const [products, setProducts] = useState(initialProducts);

  const removeProduct = (id: number) => {
    setProducts((current) =>
      current.filter((product) => product.id !== id)
    );
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-3 mb-3">
          <Heart className="text-[#c6a15b]" size={30} />
          <h1 className="text-4xl font-bold">
            My <span className="text-[#c6a15b]">Wishlist</span>
          </h1>
        </div>

        <p className="text-gray-400 mb-10">
          Your favorite products, saved in one place.
        </p>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={55} className="mx-auto text-gray-500 mb-5" />
            <h2 className="text-2xl font-semibold">
              Your wishlist is empty
            </h2>
            <p className="text-gray-400 mt-2">
              Save products you love to find them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-[#171717] border border-[#333] rounded-lg overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">
                  <p className="text-sm text-[#c6a15b]">
                    {product.category}
                  </p>

                  <h2 className="text-xl font-semibold mt-2">
                    {product.name}
                  </h2>

                  <p className="text-[#c6a15b] mt-3 text-lg">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => alert(`${product.name} added to cart!`)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#c6a15b] text-black py-3 rounded font-semibold"
                    >
                      <ShoppingBag size={18} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeProduct(product.id)}
                      aria-label="Remove from wishlist"
                      className="border border-red-500 text-red-400 px-4 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
