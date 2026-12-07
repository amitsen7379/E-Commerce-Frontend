import React, { useEffect, useMemo, useState } from "react";

export function AllProduct() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const [fakeResponse, dummyResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products", {
            signal: controller.signal,
          }),
          fetch("https://dummyjson.com/products?limit=100", {
            signal: controller.signal,
          }),
        ]);

        if (!fakeResponse.ok || !dummyResponse.ok) {
          throw new Error("Unable to fetch products. Please try again.");
        }

        const [fakeData, dummyData] = await Promise.all([
          fakeResponse.json(),
          dummyResponse.json(),
        ]);

        const fakeProducts = fakeData.map((item) => ({
          ...item,
          source: "Fake Store",
          category: item.category,
          image: item.image,
          price: Number(item.price),
        }));

        const dummyProducts = dummyData.products.map((item) => ({
          ...item,
          source: "DummyJSON",
          category: item.category,
          image: item.thumbnail || item.images?.[0],
          price: Number(item.price),
        }));

        setProducts([...fakeProducts, ...dummyProducts]);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))].sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesSource =
        source === "all" || product.source === source;

      return matchesSearch && matchesCategory && matchesSource;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, search, category, source, sort]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id &&
        item.source === product.source);

      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.source === product.source
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const exists = current.some(
        (item) => item.id === product.id && item.source === product.source
      );

      return exists
        ? current.filter(
            (item) =>
              !(item.id === product.id && item.source === product.source)
          )
        : [...current, product];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setSource("all");
    setSort("default");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
              S
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Shop<span className="text-indigo-600">Sphere</span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs text-slate-500">Your shopping cart</p>
              <p className="text-sm font-bold">
                ${cartTotal.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() =>
                document.getElementById("cart-section")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="relative flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <span>🛒</span>
              <span>Cart</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-600 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
              Discover your next favorite
            </span>

            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
              Great products.
              <br />
              Better discoveries.
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
              Explore a collection of products from two different catalogs,
              find what you love, and add your favorites to the cart.
            </p>

            <button
              onClick={() =>
                document.getElementById("products-section")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="mt-7 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
            >
              Explore products →
            </button>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10 sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: "Total products",
              value: products.length,
              icon: "📦",
            },
            {
              label: "Fake Store",
              value: products.filter((p) => p.source === "Fake Store").length,
              icon: "🏪",
            },
            {
              label: "DummyJSON",
              value: products.filter((p) => p.source === "DummyJSON").length,
              icon: "🛍️",
            },
            {
              label: "Wishlist",
              value: wishlist.length,
              icon: "❤️",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{stat.label}</span>
                <span className="text-xl">{stat.icon}</span>
              </div>
              <p className="mt-2 text-2xl font-extrabold">{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Search and filters */}
        <section
          id="products-section"
          className="mb-6 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-extrabold">Find your product</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Search, filter, and sort the collection.
                </p>
              </div>

              <button
                onClick={resetFilters}
                className="self-start rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 sm:self-auto"
              >
                Reset filters
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative lg:col-span-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">
                  🔎
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="all">All sources</option>
                <option value="Fake Store">Fake Store API</option>
                <option value="DummyJSON">DummyJSON API</option>
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="default">Sort: Recommended</option>
                <option value="low">Price: Low to high</option>
                <option value="high">Price: High to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </section>

        {/* Product heading */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Explore products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Loading the latest catalog..."
                : `${filteredProducts.length} products found`}
            </p>
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
            TWO CATALOGS
          </span>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <p className="font-semibold">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 font-bold underline"
            >
              Reload page
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="h-48 rounded-xl bg-slate-200" />
                <div className="mt-4 h-4 w-4/5 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-2/5 rounded bg-slate-200" />
                <div className="mt-5 h-10 rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {/* Products */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const isFavorite = wishlist.some(
                (item) =>
                  item.id === product.id && item.source === product.source
              );

              const quantity = cart.find(
                (item) =>
                  item.id === product.id && item.source === product.source
              )?.quantity || 0;

              return (
                <article
                  key={`${product.source}-${product.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60"
                >
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-white p-5">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                      {product.source}
                    </span>

                    <button
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        isFavorite
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        isFavorite
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:text-rose-600"
                      }`}
                    >
                      {isFavorite ? "♥" : "♡"}
                    </button>

                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
                    <p className="mb-2 text-xs font-medium capitalize text-slate-400">
                      {product.category}
                    </p>

                    <h3
                      title={product.title}
                      className="min-h-12 line-clamp-2 text-sm font-bold leading-6 text-slate-800"
                    >
                      {product.title}
                    </h3>

                    {product.rating && (
                      <div className="mt-2 flex items-center gap-1 text-xs">
                        <span className="text-amber-500">★</span>
                        <span className="font-bold text-slate-700">
                          {Number(product.rating.rate ?? product.rating).toFixed(1)}
                        </span>
                        {product.rating.count != null && (
                          <span className="text-slate-400">
                            ({product.rating.count} reviews)
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                        ${product.price.toFixed(2)}
                      </p>

                      {quantity > 0 && (
                        <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                          In cart: {quantity}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
                    >
                      <span>＋</span>
                      Add to cart
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <div className="text-5xl">🔍</div>
            <h3 className="mt-4 text-xl font-extrabold">
              No products found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try a different search term or change your filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Cart details */}
        <section
          id="cart-section"
          className="mt-12 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold">Your shopping cart</h2>
              <p className="mt-1 text-sm text-slate-500">
                {cartCount} item{cartCount !== 1 ? "s" : ""} in your cart
              </p>
            </div>

            {cart.length > 0 && (
              <button
                onClick={() => setCart([])}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                Clear cart
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <div className="text-4xl">🛒</div>
              <p className="mt-3 font-semibold text-slate-700">
                Your cart is waiting for something good.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Add a product to see it here.
              </p>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-slate-100">
              {cart.map((item) => (
                <div
                  key={`${item.source}-${item.id}`}
                  className="flex items-center gap-4 py-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 w-16 rounded-xl bg-slate-50 object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-sm font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() =>
                        setCart((current) =>
                          current
                            .map((product) =>
                              product.id === item.id &&
                              product.source === item.source
                                ? {
                                    ...product,
                                    quantity: product.quantity - 1,
                                  }
                                : product
                            )
                            .filter((product) => product.quantity > 0)
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"
                    >
                      −
                    </button>

                    <span className="w-5 text-center text-sm font-bold">
                      {item.quantity}
                    </span>

                    <button
                      aria-label="Increase quantity"
                      onClick={() => addToCart(item)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"
                    >
                      +
                    </button>
                  </div>

                  <p className="w-20 text-right text-sm font-extrabold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              <div className="flex items-center justify-between pt-5">
                <span className="font-semibold text-slate-600">
                  Cart total
                </span>
                <span className="text-2xl font-black text-indigo-700">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Demo cart only. No payment or order is submitted.
              </p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-slate-400">
          Built with React & Tailwind CSS · Powered by Fake Store API and
          DummyJSON
        </footer>
      </main>
    </div>
  );
}