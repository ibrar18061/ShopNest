
"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const products = [
  {
    id: "1",
    name: "Classic Watch",
    category: "Accessories",
    price: 4500,
    description: "A stylish classic watch for everyday use.",
  },
  {
    id: "2",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 6500,
    description: "Enjoy your favourite music with wireless headphones.",
  },
  {
    id: "3",
    name: "Leather Handbag",
    category: "Fashion",
    price: 5500,
    description: "A modern handbag with an elegant design.",
  },
];

function ProductDetailsContent() {
  const params = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === params.id);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#090909] text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <Link href="/shop" className="text-[#c6a15b] mt-5 underline">
          Return to Shop
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-16">
      <div className="max-w-5xl mx-auto bg-[#171717] border border-[#333] rounded-xl p-8">
        <p className="text-[#c6a15b]">{product.category}</p>

        <h1 className="text-4xl font-bold mt-3">
          {product.name}
        </h1>

        <p className="text-gray-400 mt-5">
          {product.description}
        </p>

        <p className="text-3xl text-[#c6a15b] font-bold mt-8">
          Rs. {product.price.toLocaleString("en-PK")}
        </p>

        <div className="flex items-center gap-5 mt-8">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="border border-gray-600 px-4 py-2 rounded"
          >
            -
          </button>

          <span className="text-xl">{quantity}</span>

          <button
            onClick={() => setQuantity(quantity + 1)}
            className="border border-gray-600 px-4 py-2 rounded"
          >
            +
          </button>
        </div>

        <button
          onClick={() => alert(`${product.name} added to cart!`)}
          className="bg-[#c6a15b] text-black font-bold px-8 py-3 rounded-lg mt-8 hover:bg-[#d8b875]"
        >
          Add to Cart
        </button>

        <div className="mt-8">
          <Link href="/shop" className="text-[#c6a15b] underline">
            Back to Shop
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#090909] text-white flex items-center justify-center">
          Loading product...
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
