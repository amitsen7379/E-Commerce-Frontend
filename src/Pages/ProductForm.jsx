import React, { useState } from "react";

export function ProductForm() {
    const [product_name, setProductName] = useState("");
    const [product_description, setProductDescription] = useState("");
    const [product_price, setProductPrice] = useState("");
    const [product_category, setProductCategory] = useState("");
    const [product_image, setProductImage] = useState(null);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");
        setError("");

        // Basic validation
        if (
            !product_name ||
            !product_description ||
            !product_price ||
            !product_category ||
            !product_image
        ) {
            setError("Please fill all fields and select a product image.");
            return;
        }

        try {
            setLoading(true);

            // Create FormData
            const formData = new FormData();

            formData.append("product_name", product_name);
            formData.append("product_description", product_description);
            formData.append("product_price", product_price);
            formData.append("product_category", product_category);
            formData.append("product_image", product_image);

            // Send data to backend
            const res = await fetch(
                "http://localhost:5005/api/create-product",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to create product");
            }

            setMessage(data.message || "Product created successfully!");

            // Clear form
            setProductName("");
            setProductDescription("");
            setProductPrice("");
            setProductCategory("");
            setProductImage(null);

            // Reset file input
            e.target.reset();

        } catch (err) {
            console.error("Error:", err);
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="mx-auto max-w-3xl">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Add New Product
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Enter the product details below to add a new product.
                    </p>
                </div>

                {/* Form Card */}
                <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

                    {/* Success Message */}
                    {message && (
                        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {message}
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* Product Name */}
                        <div className="mb-5">
                            <label
                                htmlFor="product_name"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Product Name
                            </label>

                            <input
                                id="product_name"
                                type="text"
                                value={product_name}
                                onChange={(e) =>
                                    setProductName(e.target.value)
                                }
                                placeholder="Enter product name"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Product Description */}
                        <div className="mb-5">
                            <label
                                htmlFor="product_description"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Product Description
                            </label>

                            <textarea
                                id="product_description"
                                rows="5"
                                value={product_description}
                                onChange={(e) =>
                                    setProductDescription(e.target.value)
                                }
                                placeholder="Enter product description"
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Price + Category */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* Price */}
                            <div>
                                <label
                                    htmlFor="product_price"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Product Price
                                </label>

                                <input
                                    id="product_price"
                                    type="number"
                                    min="0"
                                    value={product_price}
                                    onChange={(e) =>
                                        setProductPrice(e.target.value)
                                    }
                                    placeholder="Enter price"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label
                                    htmlFor="product_category"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Product Category
                                </label>

                                <input
                                    id="product_category"
                                    type="text"
                                    value={product_category}
                                    onChange={(e) =>
                                        setProductCategory(e.target.value)
                                    }
                                    placeholder="Enter category"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                            </div>

                        </div>

                        {/* Product Image */}
                        <div className="mt-5">
                            <label
                                htmlFor="product_image"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Product Image
                            </label>

                            <input
                                id="product_image"
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setProductImage(e.target.files[0])
                                }
                                className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 text-sm text-gray-700 file:mr-4 file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                            />

                            {product_image && (
                                <p className="mt-2 text-sm text-gray-500">
                                    Selected: {product_image.name}
                                </p>
                            )}
                        </div>

                        {/* Image Preview */}
                        {product_image && (
                            <div className="mt-5">
                                <p className="mb-2 text-sm font-semibold text-gray-700">
                                    Image Preview
                                </p>

                                <img
                                    src={URL.createObjectURL(product_image)}
                                    alt="Product Preview"
                                    className="h-40 w-40 rounded-xl border border-gray-200 object-cover shadow-sm"
                                />
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-7 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-blue-400"
                        >
                            {loading ? "Creating Product..." : "Create Product"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}