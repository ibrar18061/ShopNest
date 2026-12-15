
"use client";

import { useState } from "react";
import { Plus, Trash2, Boxes } from "lucide-react";

type Category = {
  id: number;
  name: string;
  description: string;
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "Electronics", description: "Electronic devices and accessories" },
    { id: 2, name: "Fashion", description: "Clothing, shoes and fashion products" },
    { id: 3, name: "Accessories", description: "Watches, bags and other accessories" },
    { id: 4, name: "Home", description: "Home decoration and household items" },
    { id: 5, name: "Beauty", description: "Skincare and beauty products" },
  ]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function addCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !description.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (categories.some(
      (category) => category.name.toLowerCase() === name.trim().toLowerCase()
    )) {
      alert("This category already exists.");
      return;
    }

    const newCategory: Category = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
    };

    setCategories([...categories, newCategory]);
    setName("");
    setDescription("");

    alert("Category added successfully!");
  }

  function deleteCategory(id: number) {
    setCategories(categories.filter((category) => category.id !== id));
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <p className="text-[#c6a15b] uppercase tracking-widest text-sm">
          ShopNest Administration
        </p>

        <h1 className="text-4xl font-bold mt-3">
          Manage <span className="text-[#c6a15b]">Categories</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Organize and manage your store categories.
        </p>

        {/* Add Category Form */}
        <section className="bg-[#171717] border border-[#333] rounded-xl p-6 mt-10">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">
            <Plus className="text-[#c6a15b]" />
            Add New Category
          </h2>

          <form onSubmit={addCategory} className="space-y-5">
            <div>
              <label className="block text-gray-300 mb-2">
                Category Name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter category name"
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Description
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter category description"
                rows={3}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-[#c6a15b]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#c6a15b] text-black font-bold px-8 py-3 rounded-lg hover:bg-[#d8b875] transition"
            >
              + Add Category
            </button>
          </form>
        </section>

        {/* Category List */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Boxes className="text-[#c6a15b]" />
            All Categories ({categories.length})
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-[#171717] border border-[#333] rounded-xl p-6 flex items-start justify-between gap-4 hover:border-[#c6a15b] transition"
              >
                <div>
                  <h3 className="text-xl font-semibold text-[#c6a15b]">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 mt-2">
                    {category.description}
                  </p>
                </div>

                <button
                  onClick={() => deleteCategory(category.id)}
                  className="text-red-400 hover:text-red-300"
                  aria-label={`Delete ${category.name}`}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <p className="text-gray-400">No categories available.</p>
          )}
        </section>

      </div>
    </main>
  );
}
