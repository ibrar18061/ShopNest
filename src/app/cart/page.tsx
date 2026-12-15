
"use client";

import { useState } from "react";

const initialItems = [
  {
    id: 1,
    name: "Classic Watch",
    price: 4500,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 6500,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
  },
];

export default function CartPage() {
  const [items, setItems] = useState(initialItems);

  const updateQuantity = (id: number, change: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + change) }
            : item
        )
    );
  };

  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#c6a15b] uppercase tracking-widest">
          Your Shopping
        </p>

        <h1 className="text-4xl font-bold mt-3 mb-10">
          Shopping <span className="text-[#c6a15b]">Cart</span>
        </h1>

        {items.length === 0 ? (
          <p className="text-gray-400 text-xl">Your cart is empty.</p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#171717] border border-[#333] rounded-lg p-5 flex flex-wrap gap-5 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h2 className="text-xl font-semibold">{item.name}</h2>
                    <p className="text-[#c6a15b] mt-2">
                      Rs. {item.price.toLocaleString("en-PK")}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="border border-gray-500 px-3 py-1"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="border border-gray-500 px-3 py-1"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-[#171717] border border-[#c6a15b]/40 rounded-lg p-6 h-fit">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="flex justify-between mb-4 text-gray-400">
                <span>Subtotal</span>
                <span>Rs. {total.toLocaleString("en-PK")}</span>
              </div>

              <div className="flex justify-between mb-5 text-gray-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t border-gray-600 pt-5 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-[#c6a15b]">
                  Rs. {total.toLocaleString("en-PK")}
                </span>
              </div>

              <button
                onClick={() => alert("Checkout will be connected later!")}
                className="w-full mt-7 bg-[#c6a15b] text-black py-3 rounded font-bold hover:bg-[#dfbd78]"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
