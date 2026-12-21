"use client"

import useShoppingCart from "@/app/Hook/useShoppingCart"
import CourseCard from "./productCard";


function ProductsList({ courses }) {
    const { cart, addToCart } = useShoppingCart(courses);
    return (
        <div
            className="grid mt-25 mb-40 grid-cols-4 max-w-[1200px]  mx-auto gap-5 relative z-40"
        >
            {courses ? courses.map((course, index) => (
                <CourseCard key={index}  {...course} addToCart={addToCart} />
            )) : "هنوز محصولی ثبت نشده یا مشکلی از سمت سرور هست"}
        </div>
    )
}

export default ProductsList