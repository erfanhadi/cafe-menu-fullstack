
function SectionDivider() {
    return (
        <div className="absolute left-0 top-0 -translate-y-1/2 w-full h-44 z-40 flex items-center justify-center overflow-hidden">

            <span className="absolute text-[clamp(100px,18vw,240px)] font-serif font-bold text-coffee-latte/10 leading-none select-none whitespace-nowrap">
                EXPLORE
            </span>

            <div className="relative z-10 flex items-center gap-5 w-full px-8">

                <div className="flex-1 h-px bg-coffee-latte/50" />

                <span className="text-coffee-cream text-xs md:text-base tracking-[0.25em] whitespace-nowrap">
                    OUR MENU
                </span>

                <div className="flex-1 h-px bg-coffee-latte/50" />

            </div>
        </div>
    );
}

export default SectionDivider;

