"use client"
import React, { useEffect, useState } from 'react'
import CartContext from './ShoppingCart'


export function CartProvider({children}) {
    const [cart , setCart] = useState([]);
    const [isCartLoaded, setIsCartLoaded] = useState(false);

    useEffect(() => {
        const prevCart = localStorage.getItem("shoppingCart");
        if (prevCart) {
            setCart(JSON.parse(prevCart));
        }

        setIsCartLoaded(true);
    }, []);

    return (
        <CartContext.Provider value={{cart , setCart, isCartLoaded}}>
            {children}
        </CartContext.Provider>
    )
}
