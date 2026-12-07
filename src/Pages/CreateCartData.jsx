import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

const CartData = createContext(null);

// Supports MongoDB _id and regular id.
export function getProductId(product) {
    const id = product?._id ?? product?.id ?? product?.productId;
    return id == null ? "" : String(id);
}

function normalizeProduct(product) {
    return {
        ...product,
        quantity: Math.max(1, Number(product.quantity) || 1),
        product_price: Number(product.product_price) || 0,
    };
}

export function CreateCartData({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("cartItems");
            const parsedCart = savedCart
                ? JSON.parse(savedCart)
                : [];

            return Array.isArray(parsedCart)
                ? parsedCart.map(normalizeProduct)
                : [];
        } catch (error) {
            console.error("Error loading cart:", error);
            return [];
        }
    });

    // Save whenever the cart changes.
    useEffect(() => {
        try {
            localStorage.setItem(
                "cartItems",
                JSON.stringify(cartItems)
            );
        } catch (error) {
            console.error("Error saving cart:", error);
        }
    }, [cartItems]);

    // Add a new product or increase the existing product's quantity.
    const addToCart = useCallback((product) => {
        const productId = getProductId(product);

        if (!productId) {
            console.error(
                "Cannot add product: missing _id or id",
                product
            );
            return;
        }

        setCartItems((previousCart) => {
            const existingItem = previousCart.find(
                (item) => getProductId(item) === productId
            );

            if (existingItem) {
                return previousCart.map((item) =>
                    getProductId(item) === productId
                        ? {
                              ...item,
                              quantity:
                                  (Number(item.quantity) || 1) + 1,
                          }
                        : item
                );
            }

            return [
                ...previousCart,
                {
                    ...normalizeProduct(product),
                    quantity: 1,
                },
            ];
        });
    }, []);

    // Set a product's quantity.
    const updateQuantity = useCallback((id, quantity) => {
        const productId = String(id);
        const nextQuantity = Math.max(
            1,
            Math.floor(Number(quantity) || 1)
        );

        setCartItems((previousCart) =>
            previousCart.map((item) =>
                getProductId(item) === productId
                    ? { ...item, quantity: nextQuantity }
                    : item
            )
        );
    }, []);

    // Remove only the selected product.
    const removeFromCart = useCallback((id) => {
        const productId = String(id);

        setCartItems((previousCart) =>
            previousCart.filter(
                (item) => getProductId(item) !== productId
            )
        );
    }, []);

    // Clear the cart after an order is successfully completed.
    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const value = {
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
    };

    return (
        <CartData.Provider value={value}>
            {children}
        </CartData.Provider>
    );
}

export function useCart() {
    const context = useContext(CartData);

    if (!context) {
        throw new Error(
            "useCart must be used within CreateCartData"
        );
    }

    return context;
}