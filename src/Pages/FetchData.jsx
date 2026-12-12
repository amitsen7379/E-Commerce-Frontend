import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart, getProductId } from "./CreateCartData";

export function FetchData() {
    const [productsData, setProductsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();
    const navigate = useNavigate();

    // Fetch products from backend.
    useEffect(() => {
        const controller = new AbortController();

        async function fetchProducts() {
            try {
                setLoading(true);
                setError("");

                const res = await fetch(
                    "https://e-commerce-backend-u0pc.onrender.com/api/products",
                    { signal: controller.signal }
                );

                if (!res.ok) {
                    throw new Error(
                        `Failed to fetch products: ${res.status}`
                    );
                }

                const data = await res.json();

                // Supports either an array or { products: [...] }.
                const products = Array.isArray(data)
                    ? data
                    : data.products;

                if (!Array.isArray(products)) {
                    throw new Error(
                        "Invalid API response. Expected a products array."
                    );
                }

                setProductsData(products);
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error("Product fetch error:", err);
                    setError(err.message || "Unable to load products.");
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

    // Add product to cart.
    const handleAddToCart = (product) => {
        addToCart(product);
        navigate("/cart");
    };

    // Buy only this product.
    const handleBuyNow = (product) => {
        const selectedProduct = {
            ...product,
            quantity: 1,
            product_price: Number(product.product_price) || 0,
        };

        navigate("/buy", {
            state: {
                product: selectedProduct,
                products: [selectedProduct],
                type: "single",
            },
        });
    };

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-lg font-semibold text-gray-600">
                    Loading products...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-12 text-center">
                <p className="font-semibold text-red-600">{error}</p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">

            {/* Heading */}
            <div className="mx-auto mb-10 max-w-7xl text-center">
                <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
                    Our Products
                </h1>

                <p className="mt-2 text-gray-500">
                    Explore our latest collection
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/cart")}
                    className="mt-4 rounded-lg bg-gray-800 px-5 py-2 font-semibold text-white hover:bg-gray-900"
                >
                    🛒 View Cart
                </button>
            </div>

            {/* Products Grid */}
            {productsData.length === 0 ? (
                <p className="py-10 text-center text-gray-500">
                    No products available.
                </p>
            ) : (
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {productsData.map((product) => {
                        const id = getProductId(product);
                        const price =
                            Number(product.product_price) || 0;

                        return (
                            <div
                                key={id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                {/* Product Image */}
                                <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
                                    <img
                                        src={
                                            product.product_image ||
                                            "https://placehold.co/300x300?text=Product"
                                        }
                                        alt={
                                            product.product_name ||
                                            "Product"
                                        }
                                        loading="lazy"
                                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {/* Product Details */}
                                <div className="p-5">
                                    <p className="mb-2 text-sm font-medium capitalize text-blue-600">
                                        {product.product_category ||
                                            "General"}
                                    </p>

                                    <h2 className="mb-3 line-clamp-2 text-lg font-semibold text-gray-800">
                                        {product.product_name ||
                                            "Unnamed Product"}
                                    </h2>

                                    <div className="mb-4 flex flex-wrap items-center gap-2">
                                        <span className="rounded bg-yellow-100 px-2 py-1 text-sm font-semibold text-yellow-700">
                                            ⭐⭐⭐⭐⭐
                                        </span>

                                        <span className="text-sm text-gray-500">
                                            Excellent Product
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-4 flex items-center justify-between gap-2">
                                        <span className="text-2xl font-bold text-gray-900">
                                            ₹{price.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Add to Cart */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleAddToCart(product)
                                        }
                                        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        Add to Cart
                                    </button>

                                    {/* Buy Now */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleBuyNow(product)
                                        }
                                        className="mt-3 w-full rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700"
                                    >
                                        Buy Now
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
