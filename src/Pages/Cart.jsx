import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart, getProductId } from "./CreateCartData";

export function Cart() {
    const {
        cartItems = [],
        updateQuantity,
        removeFromCart,
    } = useCart();

    const navigate = useNavigate();

    // Calculate total quantity of all products.
    const totalItems = cartItems.reduce(
        (total, item) => total + (Number(item.quantity) || 1),
        0
    );

    // Calculate total price of the cart.
    const totalPrice = cartItems.reduce((total, item) => {
        const price = Number(item.product_price) || 0;
        const quantity = Number(item.quantity) || 1;

        return total + price * quantity;
    }, 0);

    // Increase quantity for one product.
    const handleIncrease = (item) => {
        updateQuantity(
            getProductId(item),
            (Number(item.quantity) || 1) + 1
        );
    };

    // Decrease quantity for one product.
    const handleDecrease = (item) => {
        updateQuantity(
            getProductId(item),
            Math.max(1, (Number(item.quantity) || 1) - 1)
        );
    };

    // Remove one product.
    const handleRemove = (item) => {
        removeFromCart(getProductId(item));
    };

    // Buy only the selected product.
    const handleBuyNow = (item) => {
        const selectedProduct = {
            ...item,
            quantity: Number(item.quantity) || 1,
            product_price: Number(item.product_price) || 0,
        };

        navigate("/buy", {
            state: {
                product: selectedProduct,
                products: [selectedProduct],
                type: "single",
            },
        });
    };

    // Checkout all products.
    const handleCheckout = () => {
        const checkoutProducts = cartItems.map((item) => ({
            ...item,
            quantity: Number(item.quantity) || 1,
            product_price: Number(item.product_price) || 0,
        }));

        navigate("/buy", {
            state: {
                products: checkoutProducts,
                type: "cart",
            },
        });
    };

    // Empty cart.
    if (cartItems.length === 0) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
                <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-lg">
                    <div className="mb-5 text-6xl">🛒</div>

                    <h2 className="mb-2 text-2xl font-bold text-gray-800">
                        Your cart is empty
                    </h2>

                    <p className="mb-6 text-gray-500">
                        Add some products to your cart to get started.
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            🛒 Your Cart
                        </h1>

                        <p className="mt-2 text-gray-500">
                            {totalItems}{" "}
                            {totalItems === 1 ? "item" : "items"} in
                            your cart
                        </p>
                    </div>

                    <div className="w-fit rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-700">
                        {totalItems} Items
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Product list */}
                    <div className="space-y-5 lg:col-span-2">
                        {cartItems.map((item) => {
                            const id = getProductId(item);
                            const price =
                                Number(item.product_price) || 0;
                            const quantity =
                                Number(item.quantity) || 1;
                            const productTotal = price * quantity;

                            return (
                                <div
                                    key={id}
                                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row">

                                        {/* Image */}
                                        <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-3 sm:w-36">
                                            <img
                                                src={
                                                    item.product_image ||
                                                    "https://placehold.co/300x300?text=Product"
                                                }
                                                alt={item.product_name || "Product"}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-col justify-between gap-3 sm:flex-row">
                                                <div className="min-w-0">
                                                    <h2 className="break-words text-lg font-bold text-gray-900">
                                                        {item.product_name ||
                                                            "Unnamed Product"}
                                                    </h2>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        Product ID: {id}
                                                    </p>

                                                    <p className="mt-2 text-sm text-gray-600">
                                                        Unit price: ₹
                                                        {price.toFixed(2)}
                                                    </p>
                                                </div>

                                                <div className="sm:text-right">
                                                    <p className="text-xl font-bold text-blue-600">
                                                        ₹
                                                        {productTotal.toFixed(2)}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        {price.toFixed(2)} ×{" "}
                                                        {quantity}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Quantity controls */}
                                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                                <span className="text-sm font-medium text-gray-600">
                                                    Quantity:
                                                </span>

                                                <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDecrease(item)
                                                        }
                                                        disabled={quantity <= 1}
                                                        aria-label="Decrease quantity"
                                                        className="bg-gray-100 px-4 py-2 text-lg font-bold hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        −
                                                    </button>

                                                    <span className="min-w-12 px-4 py-2 text-center font-semibold">
                                                        {quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleIncrease(item)
                                                        }
                                                        aria-label="Increase quantity"
                                                        className="bg-gray-100 px-4 py-2 text-lg font-bold hover:bg-gray-200"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="mt-5 flex flex-wrap gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleBuyNow(item)
                                                    }
                                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                                                >
                                                    🛍️ Buy Now
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemove(item)
                                                    }
                                                    className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                                                >
                                                    🗑 Remove Item
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order summary */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
                            <h2 className="mb-6 text-xl font-bold text-gray-900">
                                Order Summary
                            </h2>

                            <div className="mb-4 flex justify-between gap-4 text-gray-600">
                                <span>Items ({totalItems})</span>
                                <span className="font-medium">
                                    ₹{totalPrice.toFixed(2)}
                                </span>
                            </div>

                            <div className="mb-4 flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="font-medium text-green-600">
                                    FREE
                                </span>
                            </div>

                            <div className="my-5 border-t border-gray-200" />

                            <div className="mb-6 flex items-center justify-between gap-4">
                                <span className="text-lg font-bold text-gray-900">
                                    Total
                                </span>

                                <span className="text-2xl font-bold text-blue-600">
                                    ₹{totalPrice.toFixed(2)}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={handleCheckout}
                                className="w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-md hover:bg-blue-700"
                            >
                                Proceed to Checkout →
                            </button>

                            <p className="mt-5 text-center text-xs text-gray-500">
                                🔒 Secure checkout
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}