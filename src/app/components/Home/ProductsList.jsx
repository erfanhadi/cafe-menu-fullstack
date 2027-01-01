"use client"
import useShoppingCart from "@/app/Hook/useShoppingCart"
import ProductCard from "./ProductCard"
import SectionDivider from "./SectionDivider";


function ProductsList({ products }) {
    const { addToCart } = useShoppingCart(products);

    return (
        <div className="w-full bg-coffee-dark relative" id="menu">
            <SectionDivider/>
            <div
                className="grid pt-30 pb-40 grid-cols-4 max-w-[1200px]  mx-auto gap-5 relative z-40"
            >
                {products ? products.map((product) => (
                    <ProductCard key={product?._id}  {...product} addToCart={addToCart} />
                )) : "هنوز محصولی ثبت نشده یا مشکلی از سمت سرور هست"}
            </div>
        </div>
    )
}

export default ProductsList