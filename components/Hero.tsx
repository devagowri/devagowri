export default function Hero() {
    return (
        <section className="mt-24 bg-[#F8F7F2] px-4">
            <div
                className="relative h-[85vh] overflow-hidden rounded-[28px] bg-cover bg-center"
                style={{
                    backgroundImage: "url('/hero.jpg')",
                }}
            >

                <svg
                    className="pointer-events-none absolute bottom-0 left-0 z-10 h-22 w-90 max-w-full"
                    viewBox="0 0 360 88"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <path
                        d="
                            M0 -3.5C0 20.5 12 32 36 
                            32H280C339.5 32 280 88 344 
                            88H0V-3.5Z
                        "
                        fill="#F8F7F2"
                    />

                </svg>

                <div className="absolute bottom-1 left-1 z-20 flex items-center gap-1.5">
                    {["HOMESTAYS", "VILLAS", "EXPERIENCES"].map(
                        (item) => (
                            <button
                                key={item}
                                type="button"
                                className="rounded-full border border-black/15 bg-transparent px-3 py-2 text-[10px] font-semibold tracking-wide text-primary transition hover:bg-primary hover:text-white"
                            >
                                {item}
                            </button>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}