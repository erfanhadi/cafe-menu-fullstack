"use client"

import ProductCard from "./ProductCard";


function ProductsList({ products }) {
    return (
        <div
            className="grid mt-25 mb-40 grid-cols-4 max-w-[1200px]  mx-auto gap-5 relative z-40"
        >
            {products ? products.map((product, index) => (
                <ProductCard key={index} {...product} />
            )) : "هنوز محصولی ثبت نشده یا مشکلی از سمت سرور هست"}
        </div>
    )
}

export default ProductsList