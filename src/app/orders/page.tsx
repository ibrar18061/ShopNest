
"use client";

import { Package, Truck, CheckCircle } from "lucide-react";

const orders = [
  {
    id: "SN1001",
    date: "10 December 2026",
    products: "Classic Watch, Leather Handbag",
    amount: 10000,
    payment: "Cash on Delivery",
    status: "Delivered",
  },
  {
    id: "SN1002",
    date: "12 December 2026",
    products: "Wireless Headphones",
    amount: 6500,
    payment: "Cash on Delivery",
    status: "Processing",
  },
  {
    id: "SN1003",
    date: "14 December 2026",
    products: "Running Shoes",
    amount: 7000,
    payment: "Cash on Delivery",
    status: "Shipped",
  },
];

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <p className="text-[#c6a15b] uppercase tracking-widest">
          Your purchases
        </p>

        <h1 className="text-4xl font-bold mt-3 mb-10">
          My <span className="text-[#c6a15b]">Orders</span>
        </h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-[#171717] border border-[#333] rounded-xl p-6"
            >
              <div className="flex flex-wrap justify-between gap-4 border-b border-gray-700 pb-5">

                <div>
                  <p className="text-gray-400 text-sm">Order ID</p>
                  <h2 className="text-xl font-semibold text-[#c6a15b]">
                    #{order.id}
                  </h2>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Order Date</p>
                  <p className="mt-1">{order.date}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Order Status</p>
                  <span
                    className={`inline-block mt-1 px-3 py-1 rounded text-sm ${
                      order.status === "Delivered"
                        ? "bg-green-900 text-green-300"
                        : order.status === "Shipped"
                        ? "bg-blue-900 text-blue-300"
                        : "bg-yellow-900 text-yellow-300"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5 mt-5">

                <div>
                  <p className="text-gray-400 text-sm">Products</p>
                  <p className="mt-2">{order.products}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Payment Method</p>
                  <p className="mt-2">{order.payment}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Total Amount</p>
                  <p className="mt-2 text-[#c6a15b] font-bold text-lg">
                    Rs. {order.amount.toLocaleString("en-PK")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-6 text-gray-400 text-sm">
                {order.status === "Delivered" ? (
                  <CheckCircle size={18} className="text-green-400" />
                ) : order.status === "Shipped" ? (
                  <Truck size={18} className="text-blue-400" />
                ) : (
                  <Package size={18} className="text-yellow-400" />
                )}

                <span>Thank you for shopping with ShopNest!</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
