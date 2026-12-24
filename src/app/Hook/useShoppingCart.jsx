"use client"
import { useContext, useEffect } from 'react'
import CartContext from '../context/ShoppingCart';



function useShoppingCart(products) {
    const { cart, setCart, isCartLoaded } = useContext(CartContext);
    useEffect(() => {
        if (isCartLoaded) {
            localStorage.setItem("shoppingCart", JSON.stringify(cart));
        }
    }, [cart, isCartLoaded]);

    const addToCart = (id) => {
        const mainProduct = Array.isArray(products)
            ? products.find((product) => product._id === id)
            : products?._id === id
                ? products
                : null;

        if (mainProduct) {
            setCart(prevCart => [...prevCart, mainProduct]);;
        }
    };
    return { addToCart };
}

export default useShoppingCart