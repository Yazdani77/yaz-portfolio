"use client";

import { CartProvider } from "./CartContext";

export default function LuxuryJewelleryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <CartProvider>
            {children}
        </CartProvider>
    );
}
