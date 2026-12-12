import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function Home() {
    const [productData, setProductData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const res = await fetch(
                    "https://e-commerce-backend-u0pc.onrender.com/api/products"
                );

                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await res.json();

                setProductData(data.products || []);
            } catch (error) {
                console.log(error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    // Add product to cart
    const handleAddToCart = (product) => {
        const existingCart =
            JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = existingCart.find(
            (item) => item._id === product._id
        );

        let updatedCart;

        if (existingProduct) {
            updatedCart = existingCart.map((item) =>
                item._id === product._id
                    ? {
                          ...item,
                          quantity: (item.quantity || 1) + 1,
                      }
                    : item
            );
        } else {
            updatedCart = [
                ...existingCart,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        alert("Product added to cart!");
    };

    // Buy Now
   // Buy Now
const handleBuyNow = (product) => {
    navigate("/buy", {
        state: {
            products: [
                {
                    ...product,
                    quantity: 1,
                    id: product._id,
                },
            ],
            type: "single",
        },
    });
};

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                <div className="mx-auto max-w-7xl px-4 py-20 text-center">

                    <h1 className="text-4xl font-bold md:text-6xl">
                        Welcome to Our Store
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100 md:text-xl">
                        Discover amazing products at the best prices.
                        Shop your favorite products today.
                    </p>

                    <button
                        onClick={() =>
                            document
                                .getElementById("products")
                                ?.scrollIntoView({
                                    behavior: "smooth",
                                })
                        }
                        className="mt-8 rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 shadow-lg transition hover:bg-gray-100"
                    >
                        Shop Now
                    </button>

                </div>
            </section>

            {/* Products Section */}
            <section
                id="products"
                className="mx-auto max-w-7xl px-4 py-12"
            >

                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 md:text-4xl">
                        Our Products
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Explore our latest products
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex justify-center py-20">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="mx-auto max-w-lg rounded-lg bg-red-100 p-5 text-center text-red-700">
                        <p className="font-semibold">
                            Something went wrong
                        </p>

                        <p className="mt-1">
                            {error}
                        </p>
                    </div>
                )}

                {/* Empty */}
                {!loading &&
                    !error &&
                    productData.length === 0 && (
                        <div className="py-20 text-center">
                            <p className="text-xl text-gray-500">
                                No products available.
                            </p>
                        </div>
                    )}

                {/* Product Grid */}
                {!loading &&
                    !error &&
                    productData.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {productData.map((product) => (
                                <div
                                    key={product._id}
                                    className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >

                                    {/* Product Image */}
                                    <div className="relative h-64 overflow-hidden bg-gray-100">

                                        <img
                                            src={
                                                product.product_image ||
                                                "https://via.placeholder.com/500x400?text=No+Image"
                                            }
                                            alt={
                                                product.product_name
                                            }
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        {/* Category */}
                                        {product.product_category && (
                                            <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow">
                                                {
                                                    product.product_category
                                                }
                                            </span>
                                        )}
                                    </div>

                                    {/* Product Content */}
                                    <div className="p-5">

                                        <h3 className="truncate text-xl font-bold text-gray-800">
                                            {
                                                product.product_name
                                            }
                                        </h3>

                                        <p className="mt-2 h-12 overflow-hidden text-sm text-gray-500">
                                            {
                                                product.product_description ||
                                                "No description available."
                                            }
                                        </p>

                                        {/* Price */}
                                        <div className="mt-4">
                                            <span className="text-2xl font-bold text-blue-600">
                                                ₹
                                                {
                                                    product.product_price
                                                }
                                            </span>
                                        </div>

                                        {/* Buttons */}
                                        <div className="mt-5 grid grid-cols-2 gap-3">

                                            <button
                                                onClick={() =>
                                                    handleAddToCart(
                                                        product
                                                    )
                                                }
                                                className="rounded-lg border border-blue-600 px-3 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
                                            >
                                                Add to Cart
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleBuyNow(
                                                        product
                                                    )
                                                }
                                                className="rounded-lg bg-blue-600 px-3 py-2 font-semibold text-white transition hover:bg-blue-700"
                                            >
                                                Buy Now
                                            </button>

                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    )}
            </section>

            {/* Bottom CTA */}
            <section className="bg-gray-900 py-14 text-center text-white">

                <h2 className="text-3xl font-bold">
                    Find Your Perfect Product
                </h2>

                <p className="mt-3 text-gray-400">
                    Quality products, great prices and easy shopping.
                </p>

                <button
                    onClick={() =>
                        document
                            .getElementById("products")
                            ?.scrollIntoView({
                                behavior: "smooth",
                            })
                    }
                    className="mt-6 rounded-lg bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700"
                >
                    Explore Products
                </button>

            </section>

        </div>
    );
}
