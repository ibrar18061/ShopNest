
"use client";

import { useState } from "react";
import { ClipboardList, Search } from "lucide-react";

type Order = {
  id: string;
  customer: string;
  product: string;
  amount: number;
  date: string;
  payment: string;
  status: string;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "SN1001",
      customer: "Ali",
      product: "Classic Watch, Leather Handbag",
      amount: 10000,
      date: "10 Dec 2026",
      payment: "Cash on Delivery",
      status: "Delivered",
    },
    {
      id: "SN1002",
      customer: "Sara",
      product: "Wireless Headphones",
      amount: 6500,
      date: "12 Dec 2026",
      payment: "Cash on Delivery",
      status: "Processing",
    },
    {
      id: "SN1003",
      customer: "Ahmed",
      product: "Running Shoes",
      amount: 7000,
      date: "14 Dec 2026",
      payment: "Cash on Delivery",
      status: "Shipped",
    },
  ]);

  const [search, setSearch] = useState("");

  function updateStatus(id: string, status: string) {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  }

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <p className="text-[#c6a15b] uppercase tracking-widest text-sm">
          ShopNest Administration
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Manage <span className="text-[#c6a15b]">Orders</span>
        </h1>

        <p className="text-gray-400 mt-3">
          View customer orders and manage their delivery status.
        </p>

        {/* Order Summary */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {[
            { label: "Total Orders", value: orders.length },
            {
              label: "Processing",
              value: orders.filter((o) => o.status === "Processing").length,
            },
            {
              label: "Shipped",
              value: orders.filter((o) => o.status === "Shipped").length,
            },
            {
              label: "Delivered",
              value: orders.filter((o) => o.status === "Delivered").length,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#171717] border border-[#333] rounded-xl p-6"
            >
              <p className="text-gray-400">{stat.label}</p>
              <h2 className="text-3xl font-bold text-[#c6a15b] mt-3">
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mt-10 max-w-md">
          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={20}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer..."
            className="w-full bg-[#171717] border border-gray-700 rounded-lg py-3 pl-12 pr-4 outline-none focus:border-[#c6a15b]"
          />
        </div>

        {/* Orders Table */}
        <section className="mt-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <ClipboardList className="text-[#c6a15b]" />
            Customer Orders
          </h2>

          <div className="bg-[#171717] border border-[#333] rounded-xl overflow-x-auto">
            <table className="w-full text-left min-w-[1000px]">
              <thead className="text-[#c6a15b] border-b border-gray-700">
                <tr>
                  <th className="p-5">Order ID</th>
                  <th className="p-5">Customer</th>
                  <th className="p-5">Products</th>
                  <th className="p-5">Amount</th>
                  <th className="p-5">Date</th>
                  <th className="p-5">Payment</th>
                  <th className="p-5">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-800">
                    <td className="p-5 text-[#c6a15b] font-semibold">
                      {order.id}
                    </td>
                    <td className="p-5">{order.customer}</td>
                    <td className="p-5">{order.product}</td>
                    <td className="p-5">
                      Rs. {order.amount.toLocaleString("en-PK")}
                    </td>
                    <td className="p-5">{order.date}</td>
                    <td className="p-5">{order.payment}</td>
                    <td className="p-5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(order.id, e.target.value)
                        }
                        className="bg-black border border-gray-700 rounded-lg p-2 outline-none focus:border-[#c6a15b]"
                      >
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <p className="text-gray-400 text-center py-10">
                No orders found.
              </p>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}
