
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  Heart,
  ArrowRight,
  Star,
  Plus,
  Minus,
  Trash2,
  Crown,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const categories = [
  { name: "All Products", icon: "✦" },
  { name: "Fashion", icon: "♢" },
  { name: "Electronics", icon: "⌘" },
  { name: "Home & Living", icon: "⌂" },
  { name: "Beauty", icon: "✧" },
  { name: "Accessories", icon: "◇" },
];

const products = [
  {
    id: 1,
    name: "Classic Leather Handbag",
    category: "Fashion",
    price: 8999,
    oldPrice: 10999,
    rating: 4.9,
    tag: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 12499,
    oldPrice: 14999,
    rating: 4.8,
    tag: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 3,
    name: "Luxury Wrist Watch",
    category: "Accessories",
    price: 15999,
    oldPrice: 18999,
    rating: 4.9,
    tag: "NEW ARRIVAL",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
  },
  {
    id: 4,
    name: "Minimal Ceramic Vase",
    category: "Home & Living",
    price: 3499,
    oldPrice: 4299,
    rating: 4.7,
    tag: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700",
  },
  {
    id: 5,
    name: "Premium Skincare Set",
    category: "Beauty",
    price: 5499,
    oldPrice: 6499,
    rating: 4.8,
    tag: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
  },
  {
    id: 6,
    name: "Modern Sunglasses",
    category: "Accessories",
    price: 4299,
    oldPrice: 5299,
    rating: 4.6,
    tag: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
  },
  {
    id: 7,
    name: "Elegant Fashion Outfit",
    category: "Fashion",
    price: 6999,
    oldPrice: 8499,
    rating: 4.8,
    tag: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
  },
  {
    id: 8,
    name: "Modern Desk Lamp",
    category: "Home & Living",
    price: 3899,
    oldPrice: 4599,
    rating: 4.7,
    tag: "NEW ARRIVAL",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
  },
];

type CartItem = {
  id: number;
  quantity: number;
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  const addToCart = (id: number) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === id);

      if (existing) {
        return current.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { id, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, change: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);
    return total + (product?.price || 0) * item.quantity;
  }, 0);

  const formatPrice = (price: number) =>
    "Rs. " + price.toLocaleString("en-PK");

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      {/* Announcement */}
      <div className="bg-[#c6a15b] px-4 py-2 text-center text-xs font-semibold tracking-[2px] text-black">
        ✦ FREE SHIPPING ON ORDERS ABOVE RS. 5,000 ✦
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 md:px-8">
          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c6a15b] text-[#c6a15b]">
              <Crown size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold tracking-[3px]">
                SHOP<span className="text-[#c6a15b]">NEST</span>
              </div>
              <div className="text-[8px] tracking-[4px] text-gray-400">
                LUXURY MEETS LIFESTYLE
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#" className="transition hover:text-[#c6a15b]">Home</a>
            <a href="#categories" className="transition hover:text-[#c6a15b]">Categories</a>
            <a href="#products" className="transition hover:text-[#c6a15b]">Shop</a>
            <a href="#about" className="transition hover:text-[#c6a15b]">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center rounded-full border border-white/15 px-3 py-2 lg:flex">
              <Search size={16} className="text-[#c6a15b]" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  document.getElementById("products")?.scrollIntoView();
                }}
                placeholder="Search products..."
                className="w-36 bg-transparent px-2 text-xs outline-none placeholder:text-gray-500"
              />
            </div>

            <button
              aria-label="Open shopping cart"
              onClick={() => setShowCart(true)}
              className="relative transition hover:text-[#c6a15b]"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#c6a15b] text-[10px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              aria-label="Account"
              className="hidden transition hover:text-[#c6a15b] sm:block"
              onClick={() => alert("Login and registration will be added in the next stage.")}
            >
              <UserRound size={21} />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <nav className="flex flex-col gap-4 border-t border-white/10 bg-[#111] px-6 py-5 text-sm md:hidden">
            <a href="#" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
            <a href="#products" onClick={() => setMobileMenu(false)}>Shop</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>About</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden md:min-h-[640px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #090909 0%, rgba(9,9,9,.92) 35%, rgba(9,9,9,.35) 100%), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800')",
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[4px] text-[#d4b16c]">
              <span className="h-px w-10 bg-[#c6a15b]" />
              THE ART OF SHOPPING
            </div>

            <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
              Elevate Your
              <br />
              Everyday <span className="font-serif italic text-[#c6a15b]">Style.</span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-gray-300 md:text-base">
              Discover a world of exceptional products, timeless elegance
              and everyday essentials. Experience shopping, redefined.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="flex items-center gap-3 bg-[#c6a15b] px-7 py-4 text-xs font-bold tracking-[2px] text-black transition hover:bg-[#e0c58d]"
              >
                EXPLORE COLLECTION <ArrowRight size={16} />
              </a>
              <a
                href="#categories"
                className="border border-white/40 px-7 py-4 text-xs font-semibold tracking-[2px] transition hover:border-[#c6a15b] hover:text-[#c6a15b]"
              >
                OUR CATEGORIES
              </a>
            </div>

            <div className="mt-16 flex gap-12 border-t border-white/15 pt-7">
              <div>
                <div className="text-2xl font-semibold text-[#d4b16c]">500+</div>
                <div className="mt-1 text-[10px] tracking-[2px] text-gray-400">PRODUCTS</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#d4b16c]">100%</div>
                <div className="mt-1 text-[10px] tracking-[2px] text-gray-400">QUALITY</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#d4b16c]">24/7</div>
                <div className="mt-1 text-[10px] tracking-[2px] text-gray-400">SUPPORT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
          {[
            ["✦", "Premium Quality", "Carefully selected products"],
            ["♧", "Secure Shopping", "A smooth shopping experience"],
            ["◇", "Easy Returns", "Customer-friendly policies"],
            ["⌁", "Fast Delivery", "Delivered to your doorstep"],
          ].map(([icon, title, subtitle]) => (
            <div key={title} className="flex items-center gap-3">
              <span className="text-2xl text-[#c6a15b]">{icon}</span>
              <div>
                <p className="text-xs font-semibold">{title}</p>
                <p className="mt-1 text-[10px] text-gray-500">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[4px] text-[#c6a15b]">EXPLORE OUR WORLD</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Shop By <span className="font-serif italic text-[#c6a15b]">Category</span>
          </h2>
          <p className="mt-4 text-sm text-gray-500">
            Find something special for every part of your life.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.slice(1).map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group border border-white/10 bg-[#111] px-5 py-9 text-center transition hover:border-[#c6a15b]/70 hover:bg-[#191610]"
            >
              <div className="text-4xl text-[#c6a15b]">{category.icon}</div>
              <p className="mt-5 text-sm font-medium">{category.name}</p>
              <p className="mt-2 text-[10px] tracking-[2px] text-gray-500 group-hover:text-[#c6a15b]">
                EXPLORE <ChevronRight size={12} className="inline" />
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-[#101010] px-6 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[4px] text-[#c6a15b]">HANDPICKED FOR YOU</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Featured <span className="font-serif italic text-[#c6a15b]">Products</span>
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Discover our collection of customer favourites.
              </p>
            </div>

            <div className="relative flex items-center rounded border border-white/15 px-3 py-3 lg:hidden">
              <Search size={16} className="text-[#c6a15b]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent px-2 text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`px-4 py-2 text-[10px] font-semibold tracking-wide transition ${
                    selectedCategory === category.name
                      ? "bg-[#c6a15b] text-black"
                      : "border border-white/15 text-gray-400 hover:border-[#c6a15b] hover:text-[#c6a15b]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group overflow-hidden border border-white/10 bg-[#090909]">
                <div className="relative aspect-[4/4.5] overflow-hidden bg-[#191919]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 bg-[#c6a15b] px-3 py-2 text-[9px] font-bold tracking-wider text-black">
                    {product.tag}
                  </span>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 transition hover:bg-[#c6a15b] hover:text-black"
                  >
                    <Heart
                      size={17}
                      fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                      className={wishlist.includes(product.id) ? "text-[#c6a15b]" : ""}
                    />
                  </button>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-2 bg-[#c6a15b] py-4 text-xs font-bold tracking-[2px] text-black transition group-hover:translate-y-0"
                  >
                    <ShoppingBag size={15} /> ADD TO CART
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-[10px] tracking-[2px] text-[#c6a15b]">{product.category}</p>
                  <h3 className="mt-2 text-sm font-medium">{product.name}</h3>
                  <div className="mt-3 flex items-center gap-1 text-[#c6a15b]">
                    <Star size={13} fill="currentColor" />
                    <span className="text-xs text-gray-300">{product.rating}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
                    <span className="text-xs text-gray-600 line-through">{formatPrice(product.oldPrice)}</span>
                  </div>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="mt-5 flex w-full items-center justify-center gap-2 border border-[#c6a15b]/60 py-3 text-[10px] font-bold tracking-[2px] text-[#c6a15b] transition hover:bg-[#c6a15b] hover:text-black"
                  >
                    ADD TO CART <Plus size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-20 text-center text-gray-400">
              No products found. Try another search or category.
            </div>
          )}
        </div>
      </section>

      {/* Promo */}
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#17130c] via-[#2a2112] to-[#17130c]" />
        <div className="relative mx-auto max-w-3xl">
          <Sparkles className="mx-auto text-[#c6a15b]" size={28} />
          <p className="mt-5 text-xs tracking-[4px] text-[#c6a15b]">THE SHOPNEST EXPERIENCE</p>
          <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
            Luxury in Every <span className="font-serif italic text-[#c6a15b]">Detail.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            From everyday essentials to special finds, discover products
            that bring quality and style together.
          </p>
          <a href="#products" className="mt-9 inline-flex items-center gap-3 bg-[#c6a15b] px-8 py-4 text-xs font-bold tracking-[2px] text-black hover:bg-[#e0c58d]">
            SHOP COLLECTION <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* About and Footer */}
      <footer id="about" className="border-t border-white/10 bg-[#070707] px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div>
            <div className="text-2xl font-bold tracking-[3px]">
              SHOP<span className="text-[#c6a15b]">NEST</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Your destination for quality, style and exceptional shopping.
              Discover more with ShopNest.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[3px] text-[#c6a15b]">QUICK LINKS</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-[#c6a15b]">Home</a>
              <a href="#categories" className="hover:text-[#c6a15b]">Categories</a>
              <a href="#products" className="hover:text-[#c6a15b]">Shop Products</a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[3px] text-[#c6a15b]">CUSTOMER CARE</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm text-gray-400">
              <p>Contact Us</p>
              <p>Shipping Information</p>
              <p>Return Policy</p>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-gray-600">
          © 2026 ShopNest. All Rights Reserved.
        </div>
      </footer>

      {/* Shopping Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
          <button
            aria-label="Close cart background"
            className="absolute inset-0 cursor-default"
            onClick={() => setShowCart(false)}
          />
          <div className="relative flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#111] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <h2 className="text-xl font-semibold">
                Your <span className="text-[#c6a15b]">Cart</span>
              </h2>
              <button onClick={() => setShowCart(false)} aria-label="Close cart">
                <X />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5">
              {cart.length === 0 ? (
                <div className="py-20 text-center">
                  <ShoppingBag className="mx-auto text-[#c6a15b]" size={40} />
                  <p className="mt-5 text-gray-300">Your cart is empty.</p>
                  <button onClick={() => setShowCart(false)} className="mt-5 text-xs tracking-wider text-[#c6a15b]">
                    CONTINUE SHOPPING
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const product = products.find((p) => p.id === item.id)!;
                  return (
                    <div key={item.id} className="flex gap-4 border-b border-white/10 py-5">
                      <img src={product.image} alt={product.name} className="h-24 w-20 object-cover" />
                      <div className="flex-1">
                        <p className="text-sm">{product.name}</p>
                        <p className="mt-2 text-sm text-[#c6a15b]">{formatPrice(product.price)}</p>
                        <div className="mt-3 flex items-center gap-4">
                          <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                          <span className="text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                          <button onClick={() => updateQuantity(item.id, -item.quantity)} className="ml-auto text-gray-500 hover:text-red-400" aria-label="Remove item"><Trash2 size={15} /></button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-t border-white/10 pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="font-semibold text-[#c6a15b]">{formatPrice(cartTotal)}</span>
              </div>
              <p className="mt-2 text-xs text-gray-500">Shipping calculated at checkout.</p>
              <button
                disabled={cart.length === 0}
                onClick={() => alert("Checkout will be connected to the backend in the next stage.")}
                className="mt-6 w-full bg-[#c6a15b] py-4 text-xs font-bold tracking-[2px] text-black transition hover:bg-[#e0c58d] disabled:cursor-not-allowed disabled:opacity-40"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
