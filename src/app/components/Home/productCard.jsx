"use client"
import Link from "next/link";
import { FaDotCircle } from "react-icons/fa";
import ClickSpark from "../common/Button/clickSpark";

import { FaCartPlus } from "react-icons/fa6";

import FastOrderButton from "../common/Button/FastOrderButton";

const ProductCard = ({ _id, title, description, img, price ,fastOrder , addToCart }) => {
    const PRODUCT_URL = `/products/${_id}`;

    return (
        <article className="relative w-[full] pt-3 overflow-hidden h-97 border flex flex-col justify-between rounded-lg border-coffee-walnut/60 bg-radial-[at_0%_0%] from-coffee-latte/50 to-coffee-mocha to-40%  *:p-3 space-y-3">
            <FastOrderButton fastOrder={fastOrder} productId={_id} position={"absolute"} />
            <header className="w-[90%] p-0! mx-auto min-h-[148px] rounded-lg overflow-hidden border  border-coffee-walnut/18 shadow-xl">

                <Link href={PRODUCT_URL}>
                    <img src="@/../images/eslint.webp" className="size-full object-cover" alt="" />
                </Link>
            </header>
            <main className="space-y-3 py-0! h-full flex flex-col justify-between">
                <h3 className="text-coffee-cream text-base  font-bold! line-clamp-2">
                    <Link href={PRODUCT_URL || "#"}>{title}</Link>
                </h3>
                <p className="text-coffee-cream text-sm line-clamp-2 opacity-60 ">
                    <Link href={PRODUCT_URL || "#"}>{description}</Link>
                </p>
                <div className="flex items-center gap-2">
                    <FaDotCircle className="text-sm text-coffee-caramel" />
                    <span className="text-sm text-coffee-cream">دسته بندی محصول</span>
                </div>
            </main>
            <footer className="bg-white/5 border-white/10 text-sm border-t flex items-center justify-between">
                <div className="flex items-center gap-4">

                    <ClickSpark
                        sparkColor="#3b3027"
                        shape="line"
                        sparkCount={10}
                        sparkSize={3}
                        sparkRadius={30}
                        duration={500}
                    >
                        <button
                        onClick={() => addToCart(_id)}
                        className="flex items-center px-12 py-2 rounded-xl text-2xl text-coffee-cream transition-all duration-150 border cursor-pointer border-coffee-cream/60 bg-coffee-latte hover:opacity-90 gap-1">
                            <FaCartPlus />
                        </button>
                    </ClickSpark>
                </div>
                <div className="inline-flex items-end gap-1">
                    <span className="font-black text-coffee-cream">
                        {Number(price).toLocaleString("fa-IR")}
                    </span>
                    <span className="text-coffee-cream text-xs opacity-70">تومان</span>
                </div>
            </footer>
        </article>
    );
};

export default ProductCard;
