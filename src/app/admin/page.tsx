
"use client";

import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Plus,
  Boxes,
  ClipboardList,
} from "lucide-react";

const stats = [
  {
    title: "Total Products",
    value: "6",
    icon: Package,
  },
  {
    title: "Total Orders",
    value: "3",
    icon: ShoppingCart,
  },
  {
    title: "Customers",
    value: "120",
    icon: Users,
  },
  {
    title: "Total Sales",
    value: "Rs. 23,500",
    icon: DollarSign,
  },
];

const recentOrders = [
  { id: "SN1001", customer: "Ali", amount: "Rs. 10,000", status: "Delivered" },
  { id: "SN1002", customer: "Sara", amount: "Rs. 6,500", status: "Processing" },
  { id: "SN1003", customer: "Ahmed", amount: "Rs. 7,000", status: "Shipped" },
];

const actions = [
  {
    title: "Manage Products",
    description: "View and manage store products.",
    icon: Package,
    href: "/admin/products",
  },
  {
    title: "Manage Categories",
    description: "Organize your store categories.",
    icon: Boxes,
    href: "/admin/categories",
  },
  {
    title: "Manage Orders",
    description: "View and update customer orders.",
    icon: ClipboardList,
    href: "/admin/orders",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <p className="text-[#c6a15b] uppercase tracking-widest text-sm">
          ShopNest Management
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Admin <span className="text-[#c6a15b]">Dashboard</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Welcome to your store management dashboard.
        </p>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-[#171717] border border-[#333] rounded-xl p-6"
              >
                <div className="flex justify-between items-center">
                  <p className="text-gray-400">{stat.title}</p>
                  <Icon className="text-[#c6a15b]" size={24} />
                </div>

                <h2 className="text-2xl font-bold mt-5">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Management Actions */}
        <h2 className="text-2xl font-bold mt-12 mb-6">
          Store Management
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="bg-[#171717] border border-[#333] rounded-xl p-6 hover:border-[#c6a15b] transition"
              >
                <Icon className="text-[#c6a15b]" size={30} />

                <h3 className="text-xl font-semibold mt-5">
                  {action.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">
            Recent Orders
          </h2>

          <div className="bg-[#171717] border border-[#333] rounded-xl overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="border-b border-gray-700 text-[#c6a15b]">
                <tr>
                  <th className="p-5">Order ID</th>
                  <th className="p-5">Customer</th>
                  <th className="p-5">Amount</th>
                  <th className="p-5">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-800">
                    <td className="p-5">{order.id}</td>
                    <td className="p-5">{order.customer}</td>
                    <td className="p-5">{order.amount}</td>
                    <td className="p-5">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}
