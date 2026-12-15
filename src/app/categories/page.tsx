
export default function CategoriesPage() {
    const categories = [
      "Fashion",
      "Electronics",
      "Home & Living",
      "Beauty",
      "Accessories",
    ];
  
    return (
      <main className="min-h-screen bg-[#090909] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="tracking-[4px] text-[#c6a15b]">SHOP BY CATEGORY</p>
          <h1 className="mt-5 text-5xl font-bold">Categories</h1>
  
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category}
                className="border border-white/10 bg-[#151515] p-12 transition hover:border-[#c6a15b]"
              >
                <h2 className="text-2xl">{category}</h2>
                <p className="mt-4 text-sm text-gray-400">
                  Explore our {category.toLowerCase()} collection.
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }
  