"use client"
import Modalcontext from "@/app/context/ModalManager";
import Link from "next/link";
import { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
    const {setIsModalOpen} = useContext(Modalcontext);
    const openCart = () => {
        setIsModalOpen(true);
    };
    return (
        <header className="fixed top-5 right-0 left-0 z-50 backdrop-blur-md bg-coffee-brown/20 max-w-[600px] mx-auto  border rounded-lg shadow-xl border-coffee-walnut">
            <nav className="max-w-7xl mx-auto px-6 py-4" dir="rtl">
                <div className="flex items-center justify-between">
                    <ul className="flex items-center gap-8">
                        <li>
                            <Link
                                href="/"
                                className="text-coffee-cream hover:text-coffee-latte transition-colors"
                            >
                                خانه
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/"
                                className="text-coffee-cream hover:text-coffee-latte transition-colors"
                            >
                                منو
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/"
                                className="text-coffee-cream hover:text-coffee-latte transition-colors"
                            >
                                درباره ما
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/"
                                className="text-coffee-cream hover:text-coffee-latte transition-colors"
                            >
                                تماس با ما
                            </Link>
                        </li>
                    </ul>
                    <button onClick={openCart} className="text-2xl cursor-pointer hover:text-amber-300"><FaShoppingCart /></button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
