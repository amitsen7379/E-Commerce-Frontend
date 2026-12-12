import React, { useMemo, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate, useLocation } from "react-router-dom";

export function BuyNow() {
    const location = useLocation();
    const navigate = useNavigate();

    // Get products and purchase type
    const {
        products: receivedProducts,
        product: receivedProduct,
        type = "single",
    } = location.state || {};

    // Support both single-product and cart checkout
    const products = receivedProducts ||
        (receivedProduct
            ? [{ ...receivedProduct, quantity: 1 }]
            : []);

    // Customer details form
    const [customer, setCustomer] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [orderLoading, setOrderLoading] = useState(false);
    const [orderError, setOrderError] = useState("");
    const [orderSuccess, setOrderSuccess] = useState("");

    // Update customer fields
    const handleCustomerChange = (event) => {
        const { name, value } = event.target;

        setCustomer((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Total items
    const totalItems = useMemo(() => {
        return products.reduce(
            (total, item) =>
                total + Number(item.quantity || 1),
            0
        );
    }, [products]);

    // Total price
    const totalPrice = useMemo(() => {
        return products.reduce(
            (total, item) =>
                total +
                Number(item.product_price || 0) *
                Number(item.quantity || 1),
            0
        );
    }, [products]);

    // UPI details
    const upiID = "smpubg420-1@oksbi";
    const upiPayeeName = "Sumit Mishra";

    // UPI payment URL
    const upiURL =
        `upi://pay?pa=${encodeURIComponent(upiID)}` +
        `&pn=${encodeURIComponent(upiPayeeName)}` +
        `&am=${totalPrice.toFixed(2)}` +
        `&cu=INR`;

    // Existing demo payment handler
    const handlePayment = () => {
        alert(
            `Payment of ₹${totalPrice.toFixed(2)} initiated. ` +
            "Please complete payment in your UPI app."
        );
    };

    // Confirm order and save to backend
    const handleConfirmOrder = async (event) => {
        event.preventDefault();

        setOrderError("");
        setOrderSuccess("");

        if (!products.length) {
            setOrderError("No products selected for purchase.");
            return;
        }

        if (!/^[0-9]{10}$/.test(customer.phone)) {
            setOrderError("Enter a valid 10-digit phone number.");
            return;
        }

        if (!/^[0-9]{6}$/.test(customer.pincode)) {
            setOrderError("Enter a valid 6-digit PIN code.");
            return;
        }

        // Find the logged-in user's ID.
        // Adjust these keys if your login stores the user differently.
        let userId = localStorage.getItem("userId");

        try {
            const storedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            userId =
                userId ||
                storedUser._id ||
                storedUser.id ||
                storedUser.userId;
        } catch {
            // Keep the existing userId value.
        }

        if (!userId) {
            setOrderError(
                "User ID not found. Please log in before placing your order."
            );
            return;
        }

        const orderData = {
            userId,
            products: products.map((item) => ({
                ...item,
                productId: item.productId || item._id || item.id,
                quantity: Number(item.quantity || 1),
                price: Number(item.product_price || item.price || 0),
            })),
            totalAmount: totalPrice,
            shippingAddress: {
                fullName: customer.fullName.trim(),
                email: customer.email.trim(),
                mobile: customer.phone.trim(),
                address: customer.address.trim(),
                city: customer.city.trim(),
                state: customer.state.trim(),
                pincode: customer.pincode.trim(),
            },
            paymentMethod: "UPI",
            paymentStatus: "Pending",
            orderStatus: "Confirmed",
        };

        try {
            setOrderLoading(true);

            const response = await fetch(
                "https://e-commerce-backend-u0pc.onrender.com/api/orders",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(orderData),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to create order."
                );
            }

            setOrderSuccess(
                result.message || "Order created successfully!"
            );
        } catch (error) {
            console.error("Order creation error:", error);

            setOrderError(
                error.message ||
                "Unable to create the order. Check your backend connection."
            );
        } finally {
            setOrderLoading(false);
        }
    };

    // Check products after all hooks have been called
    if (!products.length) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
                <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md w-full">
                    <div className="text-5xl mb-4">🛒</div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        Invalid Purchase
                    </h2>

                    <p className="text-gray-500 mt-2">
                        No products selected for purchase.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8">
            <div className="mx-auto max-w-4xl">

                {/* Heading */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">
                        🔐 Secure UPI Payment
                    </h2>

                    <p className="mt-2 text-gray-500">
                        {type === "single"
                            ? "Complete your purchase"
                            : "Complete your cart checkout"}
                    </p>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Products */}
                    <div className="lg:col-span-2 space-y-4">
                        {products.map((item) => {
                            const quantity = Number(item.quantity || 1);
                            const price = Number(
                                item.product_price || item.price || 0
                            );
                            const productTotal = price * quantity;
                            const productId = item._id || item.id;

                            return (
                                <div
                                    key={productId}
                                    className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4">

                                        {/* Product Image */}
                                        <div className="w-full sm:w-28 h-28 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                                            <img
                                                src={item.product_image}
                                                alt={item.product_name || "Product"}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        {/* Product Information */}
                                        <div className="flex-1">
                                            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-800">
                                                        {item.product_name}
                                                    </h3>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Product ID: {productId}
                                                    </p>
                                                </div>

                                                <div className="text-left sm:text-right">
                                                    <p className="text-xl font-bold text-green-600">
                                                        ₹{productTotal.toFixed(2)}
                                                    </p>

                                                    <p className="text-sm text-gray-500">
                                                        ₹{price.toFixed(2)} × {quantity}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Quantity */}
                                            <div className="mt-4 text-sm text-gray-600">
                                                Quantity:
                                                <span className="ml-2 font-bold text-gray-800">
                                                    {quantity}
                                                </span>
                                            </div>

                                            {/* Shipping */}
                                            {item.shippingInformation && (
                                                <p className="mt-3 text-sm text-gray-500">
                                                    🚚 {item.shippingInformation}
                                                </p>
                                            )}

                                            {/* Return Policy */}
                                            {item.returnPolicy && (
                                                <p className="mt-1 text-sm text-gray-500">
                                                    ↩️ {item.returnPolicy}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Payment Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl border border-gray-300 p-6 shadow-sm sticky top-6">

                            {/* Payment Heading */}
                            <h3 className="text-xl font-semibold text-gray-800">
                                Payment Summary
                            </h3>

                            {/* Order Type */}
                            <div className="mt-5 flex justify-between text-gray-600">
                                <span>Order Type</span>

                                <span className="font-semibold text-gray-800">
                                    {type === "single" ? "Buy Now" : "Cart"}
                                </span>
                            </div>

                            {/* Items */}
                            <div className="mt-3 flex justify-between text-gray-600">
                                <span>Items</span>
                                <span>{totalItems}</span>
                            </div>

                            {/* Total */}
                            <div className="mt-5 border-t border-gray-200 pt-5">
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-800">
                                        Total
                                    </span>

                                    <span className="text-2xl font-bold text-green-600">
                                        ₹{totalPrice.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {/* Customer Details Form */}
                            <div className="my-6 border-t border-gray-200 pt-6">
                                <h3 className="mb-4 text-xl font-bold text-gray-800">
                                    Customer & Shipping Details
                                </h3>

                                <form
                                    onSubmit={handleConfirmOrder}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            name="fullName"
                                            required
                                            value={customer.fullName}
                                            onChange={handleCustomerChange}
                                            autoComplete="name"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={customer.email}
                                            onChange={handleCustomerChange}
                                            autoComplete="email"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Phone Number *
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            value={customer.phone}
                                            onChange={handleCustomerChange}
                                            autoComplete="tel"
                                            maxLength={10}
                                            pattern="[0-9]{10}"
                                            inputMode="numeric"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="10-digit phone number"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Full Address *
                                        </label>

                                        <textarea
                                            name="address"
                                            required
                                            rows={3}
                                            value={customer.address}
                                            onChange={handleCustomerChange}
                                            autoComplete="street-address"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="House number, street, area"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            City *
                                        </label>

                                        <input
                                            type="text"
                                            name="city"
                                            required
                                            value={customer.city}
                                            onChange={handleCustomerChange}
                                            autoComplete="address-level2"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="Enter city"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            State *
                                        </label>

                                        <input
                                            type="text"
                                            name="state"
                                            required
                                            value={customer.state}
                                            onChange={handleCustomerChange}
                                            autoComplete="address-level1"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="Enter state"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            PIN Code *
                                        </label>

                                        <input
                                            type="text"
                                            name="pincode"
                                            required
                                            value={customer.pincode}
                                            onChange={(event) =>
                                                setCustomer((previous) => ({
                                                    ...previous,
                                                    pincode: event.target.value
                                                        .replace(/\D/g, "")
                                                        .slice(0, 6),
                                                }))
                                            }
                                            autoComplete="postal-code"
                                            inputMode="numeric"
                                            pattern="[0-9]{6}"
                                            maxLength={6}
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                                            placeholder="6-digit PIN code"
                                        />
                                    </div>

                                    {/* API Error */}
                                    {orderError && (
                                        <div
                                            role="alert"
                                            className="rounded-lg bg-red-50 p-3 text-sm text-red-700 break-words"
                                        >
                                            {orderError}
                                        </div>
                                    )}

                                    {/* API Success */}
                                    {orderSuccess && (
                                        <div
                                            role="status"
                                            className="rounded-lg bg-green-50 p-3 text-sm text-green-700 break-words"
                                        >
                                            {orderSuccess}
                                        </div>
                                    )}

                                    {/* Confirm Order */}
                                    <button
                                        type="submit"
                                        disabled={orderLoading || !!orderSuccess}
                                        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {orderLoading
                                            ? "Creating Order..."
                                            : orderSuccess
                                                ? "Order Confirmed"
                                                : "Confirm Order"}
                                    </button>
                                </form>
                            </div>

                            {/* Existing UPI QR Code */}
                            <div className="my-6 flex flex-col items-center border-t border-gray-200 pt-6">
                                <h3 className="mb-3 text-lg font-semibold text-gray-800">
                                    Pay with UPI
                                </h3>

                                <div className="rounded-lg bg-white p-4 shadow border border-gray-200">
                                    <QRCodeCanvas
                                        value={upiURL}
                                        size={200}
                                    />
                                </div>

                                <p className="mt-3 text-sm text-gray-600 text-center">
                                    📷 Scan this QR with your UPI app
                                </p>
                            </div>

                            {/* Existing Payment Button */}
                            <button
                                type="button"
                                onClick={handlePayment}
                                className="mt-2 w-full rounded-lg bg-green-500 px-5 py-3 font-semibold text-white transition duration-200 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
                            >
                                💳 Pay ₹{totalPrice.toFixed(2)} with UPI
                            </button>

                            {/* Security */}
                            <p className="mt-4 text-center text-xs text-gray-500">
                                🔒 Secure UPI Payment
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
