"use client"
import { useState } from 'react'

function useShoppingCart(products) {
    const [cart , setCart] = useState([]);
    const addToCart = (id) => {
        const mainProduct = Array.isArray(products)
            ? products.find((product) => product._id === id)
            : products?._id === id
                ? products
                : null;

        if (mainProduct) {
            setCart([...cart , mainProduct]);
        }
    };
    return{cart , setCart , addToCart};
}

export default useShoppingCart