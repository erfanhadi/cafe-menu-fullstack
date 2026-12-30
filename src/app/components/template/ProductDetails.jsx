"use client";

import { FaCartPlus, FaDotCircle } from "react-icons/fa";
import FastOrderButton from "../common/Button/FastOrderButton";
import useShoppingCart from "@/app/Hook/useShoppingCart";

const ProductDetails = ({product}) => {
    const {addToCart} = useShoppingCart(product);

    return (
        <>
            <section className="flex h-[332px] justify-between gap-5 mt-40 max-w-[1200px] mx-auto relative ">
                <div className="w-1/2">
                    <img
                        src="/images/eslint.webp"
                        className="rounded-lg border border-white/15 drop-shadow-xl drop-shadow-coffee-caramel/60"
                        alt=""
                    />
                </div>
                <div className="flex flex-col justify-between h-[332px] w-1/2">
                    <div className="space-y-7">
                        <h1 className="font-extrabold line-clamp-2 text-3xl text-coffee-cream">
                            {product?.title}
                        </h1>
                        <div className="flex items-center gap-2 ms-3">
                            <FaDotCircle className="text-2xl text-coffee-caramel" />
                            <span className="text-lg text-coffee-cream/75">دسته بندی محصول</span>
                        </div>
                    </div>
                    <div className="space-y-5">
                        
                        <div className="flex items-center justify-between">
                            <div className="flex items-end gap-1">
                                <p className="font-black text-3xl">
                                    {product?.price?.toLocaleString("fa-IR")}
                                </p>
                                <span className="opacity-70 text-coffee-cream">تومان</span>
                            </div>
                            <button
                            onClick={() => addToCart(product?._id)}
                            className="h-15 transition-all duration-150 hover:opacity-90 select-none text-lg flex items-center justify-center rounded-md bg-gradient-to-t border border-coffee-caramel from-coffee-caramel to-coffee-latte gap-2 text-coffee-cream max-w-max ms-auto px-12 cursor-pointer">
                                <FaCartPlus className="text-2xl" />
                                افزودن
                            </button>{" "}
                            <FastOrderButton fastOrder={product?.fastOrder} productId={product?._id} position={"absolute"}/>
                        </div>
                    </div>
                </div>
            </section>
            <div className="max-w-[1200px] mx-auto  text-justify space-y-5 mt-20 mb-40">
                <h3 className="font-black text-2xl">توضیحات  محصول :</h3>
                <p className="opacity-50 text-coffee-cream">{product?.description}</p>
            </div>
        </>
    );
};

export default ProductDetails;
