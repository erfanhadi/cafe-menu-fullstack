import Link from "next/link";

const Header = () => {
    return (
        <header className="fixed top-5 right-0 left-0 z-50 backdrop-blur-md bg-coffee-brown/20 max-w-[768px] mx-auto  border rounded-lg shadow-xl border-coffee-walnut ">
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
                                درباره ما
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/"
                                className="text-coffee-cream hover:text-coffee-latte transition-colors"
                            >
                                خدمات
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
                    <div className="text-xl font-bold text-coffee-cream">
                        کافه لوتوس
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
