"use client";
import axios from "axios";
import clsx from "clsx";
import { useState } from "react";
import { BiSolidZap } from "react-icons/bi";

function FastOrderButton({fastOrder , productId ,position}) {
    const [isFastOrder, setIsFastOrder] = useState(fastOrder);
    const [loading, setLoading] = useState(false);

    async function toggleFastOrder (){
        const newFastOrder = !isFastOrder;
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate a delay for animation purposes
            const response = await axios.patch(`http://localhost:3000/api/products/${productId}`, { fastOrder: newFastOrder });
            setIsFastOrder(response.data.data.fastOrder);
        } catch (error) {
            console.error("Error updating fast order status:", error);
        }finally {
            setLoading(false);
        }
    }

    return (
        <button onClick={toggleFastOrder} disabled={loading} className={clsx(position,"disabled:animate-spin", "disabled:cursor-not-allowed" ,loading && "animate-spin" ,"top-1.25", "right-2", "z-20", "flex", "items-center", "p-1.5", "rounded-full", "text-lg", isFastOrder && "animate-pulse", "duration-400", isFastOrder ? "text-amber-500" : "text-coffee-cream", "shadow-md" , isFastOrder && !loading &&"shadow-amber-200", "hover:text-amber-400", "transition-all, duration-150", "border", "cursor-pointer", "border-coffee-cream/30", "hover:border-amber-400/60", "bg-white/5", "gap-1")}>
            <BiSolidZap />
        </button>
    )
}

export default FastOrderButton