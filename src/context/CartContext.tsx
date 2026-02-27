"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
    product: Product;
    quantity: number;
    boxes: number;
}

interface CartContextType {
    items: CartItem[];
    addItem: (product: Product, boxes: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, boxes: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    const addItem = useCallback((product: Product, boxes: number) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.product.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.product.id === product.id
                        ? { ...item, boxes: item.boxes + boxes, quantity: (item.boxes + boxes) * product.piecesPerBox }
                        : item
                );
            }
            return [...prev, { product, boxes, quantity: boxes * product.piecesPerBox }];
        });
    }, []);

    const removeItem = useCallback((productId: string) => {
        setItems((prev) => prev.filter((item) => item.product.id !== productId));
    }, []);

    const updateQuantity = useCallback((productId: string, boxes: number) => {
        if (boxes <= 0) {
            setItems((prev) => prev.filter((item) => item.product.id !== productId));
            return;
        }
        setItems((prev) =>
            prev.map((item) =>
                item.product.id === productId
                    ? { ...item, boxes, quantity: boxes * item.product.piecesPerBox }
                    : item
            )
        );
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const totalItems = items.reduce((sum, item) => sum + item.boxes, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.boxes * item.product.sqmPerBox, 0);

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
