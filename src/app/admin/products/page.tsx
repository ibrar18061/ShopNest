
"use client";

import { useState } from "react";
import { Plus, Trash2, Package } from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Classic Watch", category: "Accessories", price: 4500, stock: 15 },
    { id: 2, name: "Wireless Headphones", category: "Electronics", price: 6500, stock: 20 },
    { id: 3, name: "Leather Handbag", category: "Fashion", price: 5500, stock: 10 },
    { id: 4, name: "Modern Lamp", category: "Home", price: 3500, stock: 12 },
    { id: 5, name: "Running Shoes", category: "Fashion", price: 7000, stock: 8 },
    { id: 6, name: "Skincare Set", category: "Beauty", price: 2800, stock: 25 },
  ]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  function addProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || Number(price) <= 0 || Number(stock) < 0) {
      alert("Please enter valid product details.");
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      category,
      price: Number(price),
      stock: Number(stock),
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");
    setStock("");

    alert("Product added successfully!");
  }

  function deleteProduct(id: number) {
    setProducts(products.filter((product) => product.id !== id));
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <p className="text-[#c6a15b] uppercase tracking-widest text-sm">
          ShopNest Administration
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Manage <span className="text-[#c6a15b]">Products</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Add, view and manage products in your online store.
        </p>

        {/* Add Product Form */}
        <section className="bg-[#171717] border border-[#333] rounded-xl p-6 mt-10">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <Plus className="text-[#c6a15b]" />
            Add New Product
          </h2>

          <form onSubmit={addProduct} className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-gray-300 mb-2">Product Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product name"
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              >
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Accessories</option>
                <option>Home</option>
                <option>Beauty</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Price (Rs.)</label>
              <input
                required
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Stock Quantity</label>
              <input
                required
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Enter stock quantity"
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              />
            </div>

            <button
              type="submit"
              className="md:col-span-2 bg-[#c6a15b] text-black font-bold py-3 rounded-lg hover:bg-[#d8b875] transition"
            >
              + Add Product
            </button>
          </form>
        </section>

        {/* Product List */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Package className="text-[#c6a15b]" />
            All Products ({products.length})
          </h2>

          <div className="bg-[#171717] border border-[#333] rounded-xl overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead className="text-[#c6a15b] border-b border-gray-700">
                <tr>
                  <th className="p-5">Product</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Stock</th>
                  <th className="p-5">Action</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-800">
                    <td className="p-5 font-medium">{product.name}</td>
                    <td className="p-5 text-gray-300">{product.category}</td>
                    <td className="p-5">Rs. {product.price.toLocaleString("en-PK")}</td>
                    <td className="p-5">{product.stock}</td>
                    <td className="p-5">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-400 hover:text-red-300"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  );
}
