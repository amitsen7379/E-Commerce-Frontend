import React, { useEffect, useState } from "react";

const ORDERS_API_URL = "https://e-commerce-backend-u0pc.onrender.com/api/orders";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch orders from the same API URL
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(ORDERS_API_URL, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch orders."
                    );
                }

                // Support common API response formats
                const ordersData = Array.isArray(result)
                    ? result
                    : Array.isArray(result.orders)
                    ? result.orders
                    : Array.isArray(result.data)
                    ? result.data
                    : [];

                setOrders(ordersData);
            } catch (err) {
                console.error("Fetch orders error:", err);
                setError(
                    err.message ||
                    "Unable to fetch orders. Please check your backend."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "N/A";
        }

        return parsedDate.toLocaleString("en-IN");
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(Number(amount) || 0);
    };

    const getStatusClass = (status) => {
        const value = String(status || "").toLowerCase();

        if (
            value === "delivered" ||
            value === "paid" ||
            value === "completed"
        ) {
            return "bg-green-100 text-green-700";
        }

        if (
            value === "cancelled" ||
            value === "failed" ||
            value === "rejected"
        ) {
            return "bg-red-100 text-red-700";
        }

        if (
            value === "shipped" ||
            value === "processing" ||
            value === "confirmed"
        ) {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-800";
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
                    <p className="text-gray-600">Loading orders...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-100 px-4 py-10">
                <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
                    <h2 className="text-xl font-bold text-red-600">
                        Unable to Load Orders
                    </h2>

                    <p className="mt-3 break-words text-gray-600">
                        {error}
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        My Orders
                    </h1>

                    <p className="mt-2 text-gray-500">
                        View your order history and purchase details.
                    </p>
                </div>

                {/* Orders Count */}
                <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Total Orders
                    </p>

                    <p className="mt-1 text-3xl font-bold text-blue-600">
                        {orders.length}
                    </p>
                </div>

                {/* Empty State */}
                {orders.length === 0 ? (
                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                        <div className="mb-4 text-5xl">📦</div>

                        <h2 className="text-xl font-bold text-gray-800">
                            No Orders Found
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Your orders will appear here after you place one.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, index) => {
                            const orderId = order._id || order.id || index;
                            const shipping = order.shippingAddress || {};
                            const products = Array.isArray(order.products)
                                ? order.products
                                : [];

                            return (
                                <div
                                    key={orderId}
                                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                                >
                                    {/* Order Header */}
                                    <div className="flex flex-col gap-4 border-b bg-gray-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Order ID
                                            </p>

                                            <p className="mt-1 break-all font-semibold text-gray-800">
                                                {order._id || order.id || "N/A"}
                                            </p>

                                            <p className="mt-2 text-sm text-gray-500">
                                                Ordered: {formatDate(
                                                    order.createdAt ||
                                                    order.created_at
                                                )}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusClass(
                                                    order.orderStatus
                                                )}`}
                                            >
                                                Order: {order.orderStatus || "N/A"}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusClass(
                                                    order.paymentStatus
                                                )}`}
                                            >
                                                Payment: {order.paymentStatus || "N/A"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Customer Details */}
                                    <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2">
                                        <div>
                                            <h3 className="mb-3 text-lg font-semibold text-gray-800">
                                                Shipping Details
                                            </h3>

                                            <div className="space-y-2 text-sm text-gray-600">
                                                <p>
                                                    <strong className="text-gray-800">
                                                        Name:
                                                    </strong>{" "}
                                                    {shipping.fullName || "N/A"}
                                                </p>

                                                <p className="break-all">
                                                    <strong className="text-gray-800">
                                                        Email:
                                                    </strong>{" "}
                                                    {shipping.email || "N/A"}
                                                </p>

                                                <p>
                                                    <strong className="text-gray-800">
                                                        Mobile:
                                                    </strong>{" "}
                                                    {shipping.mobile ||
                                                        shipping.phone ||
                                                        "N/A"}
                                                </p>

                                                <p>
                                                    <strong className="text-gray-800">
                                                        Address:
                                                    </strong>{" "}
                                                    {shipping.address || "N/A"}
                                                </p>

                                                <p>
                                                    <strong className="text-gray-800">
                                                        City:
                                                    </strong>{" "}
                                                    {shipping.city || "N/A"}
                                                </p>

                                                <p>
                                                    <strong className="text-gray-800">
                                                        State:
                                                    </strong>{" "}
                                                    {shipping.state || "N/A"}
                                                </p>

                                                <p>
                                                    <strong className="text-gray-800">
                                                        PIN Code:
                                                    </strong>{" "}
                                                    {shipping.pincode || "N/A"}
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="mb-3 text-lg font-semibold text-gray-800">
                                                Payment Details
                                            </h3>

                                            <div className="space-y-3 text-sm text-gray-600">
                                                <p>
                                                    <strong className="text-gray-800">
                                                        Payment Method:
                                                    </strong>{" "}
                                                    {order.paymentMethod || "N/A"}
                                                </p>

                                                <div className="border-t pt-3">
                                                    <p className="text-sm text-gray-500">
                                                        Total Amount
                                                    </p>

                                                    <p className="mt-1 text-2xl font-bold text-green-600">
                                                        {formatCurrency(
                                                            order.totalAmount
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                   
{/* Products Table */}
<div className="border-t p-5">
    <h3 className="mb-4 text-lg font-semibold text-gray-800">
        Ordered Products
    </h3>

    {products.length === 0 ? (
        <p className="text-sm text-gray-500">
            No product details available.
        </p>
    ) : (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                    <tr className="border-b bg-gray-50 text-gray-600">
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3">Quantity</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Subtotal</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product, productIndex) => {
                        // Product details are populated inside productId
                        const productDetails =
                            product.productId &&
                            typeof product.productId === "object"
                                ? product.productId
                                : {};

                        const productName =
                            productDetails.product_name ||
                            product.product_name ||
                            product.name ||
                            "Unnamed Product";

                        const productImage =
                            productDetails.product_image ||
                            product.product_image ||
                            product.image ||
                            "";

                        const quantity = Number(product.quantity) || 1;

                        const price = Number(
                            product.price ??
                            product.product_price ??
                            productDetails.product_price ??
                            0
                        );

                        return (
                            <tr
                                key={
                                    product._id ||
                                    productDetails._id ||
                                    product.productId ||
                                    productIndex
                                }
                                className="border-b last:border-0"
                            >
                                {/* Product Image and Name */}
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        {productImage ? (
                                            <img
                                                src={productImage}
                                                alt={productName}
                                                className="h-16 w-16 rounded-lg border border-gray-200 bg-white object-contain"
                                                loading="lazy"
                                                onError={(event) => {
                                                    event.currentTarget.style.display =
                                                        "none";
                                                }}
                                            />
                                        ) : (
                                            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                                                No Image
                                            </div>
                                        )}

                                        <div className="min-w-0">
                                            <p className="font-semibold text-gray-800">
                                                {productName}
                                            </p>

                                            {productDetails.product_category && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {productDetails.product_category}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </td>

                                <td className="px-4 py-3 text-gray-600">
                                    {quantity}
                                </td>

                                <td className="px-4 py-3 text-gray-600">
                                    {formatCurrency(price)}
                                </td>

                                <td className="px-4 py-3 font-semibold text-gray-800">
                                    {formatCurrency(price * quantity)}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    )}
</div>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
