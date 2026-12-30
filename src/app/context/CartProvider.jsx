"use client"
import React, { useEffect, useState } from 'react'
import CartContext from './ShoppingCart'


export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isCartLoaded, setIsCartLoaded] = useState(false);

    useEffect(() => {
        const prevCart = localStorage.getItem("shoppingCart");
        if (prevCart) {
            setCart(JSON.parse(prevCart));
        }

        setIsCartLoaded(true);
    }, []);

    const changeQuantity = (id, amount) => {
        setCart(prevCart =>
            prevCart.map(item =>
                item._id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, (item.quantity ?? 1) + amount)
                    }
                    : item
            )
        );
    };

    return (
        <CartContext.Provider value={{ cart, setCart, isCartLoaded, changeQuantity }}>
            {children}
        </CartContext.Provider>
    )
}
