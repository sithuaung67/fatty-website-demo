import { useEffect, useRef, useState } from "react"
import product1 from "../assets/product-1.jpg"
import product2 from "../assets/product-2.jpg"
import product3 from "../assets/product-3.jpg"
import product4 from "../assets/product-4.jpg"
import product5 from "../assets/product-5.jpg"
import product6 from "../assets/product-6.jpg"

const ProductSlider = () => {
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const products = [
        { name: "Warrior", image: product1, description: "Melee Specialist", price: 50 },
        { name: "Mage", image: product2, description: "Ranged Spellcaster", price: 50 },
        { name: "Rogue", image: product3, description: "Stealth Assassin", price: 50 },
        { name: "Paladin", image: product4, description: "Holy Defender", price: 50 },
        { name: "Archer", image: product5, description: "Long Range", price: 50 },
        { name: "Necro", image: product6, description: "Dark Arts", price: 50 },
    ];

    const CONFIG = {
        DRAG_RESISTANCE: 0.7,
        DECELERATION: 0.92,
        SNAP_THRESHOLD: 0.5,
        SNAP_STRENGTH: 0.12, // Increased slightly for faster response
        SCALE_CENTER: 1.1,
        SCALE_SIDE: 0.88,
    };

    const state = useRef({
        isDragging: false,
        startX: 0,
        startScrollLeft: 0,
        velocity: 0,
        raf: null,
        targetScroll: null,
        activeIdx: 0,
    });

    const updateVisuals = () => {
        const el = containerRef.current;
        if (!el) return;

        const center = el.scrollLeft + (el.clientWidth / 2);
        const cards = Array.from(el.children);

        let closestDist = Infinity;
        let closestIdx = 0;

        cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
            const dist = Math.abs(center - cardCenter);

            if (dist < closestDist) {
                closestDist = dist;
                closestIdx = index;
            }

            const range = 450;
            const normalizedDist = Math.min(dist, range);
            const factor = 1 - (normalizedDist / range);

            const scale = CONFIG.SCALE_SIDE + (factor * (CONFIG.SCALE_CENTER - CONFIG.SCALE_SIDE));

            card.style.transform = `scale(${scale})`;
            card.style.zIndex = Math.round(scale * 100);
            card.style.opacity = 0.7 + (0.3 * factor);
            // Minimal blur: 0px at center, max 1.5px at edges
            card.style.filter = `blur(${(1 - factor) * 1.5}px)`;
        });

        if (state.current.activeIdx !== closestIdx) {
            state.current.activeIdx = closestIdx;
            setActiveIndex(closestIdx);
        }
    };

    const animate = () => {
        const el = containerRef.current;
        const s = state.current;
        if (!el) return;

        if (s.isDragging) {
            updateVisuals();
            s.raf = requestAnimationFrame(animate);
            return;
        }

        if (s.targetScroll === null) {
            s.velocity *= CONFIG.DECELERATION;
            el.scrollLeft += s.velocity;

            if (Math.abs(s.velocity) < CONFIG.SNAP_THRESHOLD) {
                s.velocity = 0;
                findSnapTarget(el);
            }
        } else {
            const current = el.scrollLeft;
            const diff = s.targetScroll - current;
            el.scrollLeft += diff * CONFIG.SNAP_STRENGTH;

            if (Math.abs(diff) < 0.5) {
                el.scrollLeft = s.targetScroll;
                s.targetScroll = null;
            }
        }

        const maxScroll = el.scrollWidth - el.clientWidth;
        if (s.targetScroll === null && (el.scrollLeft < 0 || el.scrollLeft > maxScroll)) {
            s.velocity *= 0.5;
            findSnapTarget(el);
        }

        updateVisuals();
        s.raf = requestAnimationFrame(animate);
    };

    const findSnapTarget = (el) => {
        const cards = Array.from(el.children);
        const center = el.scrollLeft + (el.clientWidth / 2);
        let closestCard = null;
        let minDist = Infinity;

        cards.forEach(card => {
            const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
            const dist = Math.abs(center - cardCenter);
            if (dist < minDist) {
                minDist = dist;
                closestCard = card;
            }
        });

        if (closestCard) {
            state.current.targetScroll = closestCard.offsetLeft - (el.clientWidth / 2) + (closestCard.offsetWidth / 2);
        }
    };

    const onPointerDown = (e) => {
        const s = state.current;
        s.isDragging = true;
        s.startX = e.clientX;
        s.startScrollLeft = containerRef.current.scrollLeft;
        s.velocity = 0;
        s.targetScroll = null;
        containerRef.current.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
        const s = state.current;
        if (!s.isDragging) return;
        const walk = (e.clientX - s.startX) * CONFIG.DRAG_RESISTANCE;
        containerRef.current.scrollLeft = s.startScrollLeft - walk;
        const newVel = (e.clientX - s.lastX) || 0;
        s.velocity = -newVel; // Corrected direction for natural throw
        s.lastX = e.clientX;
    };

    const onPointerUp = (e) => {
        const s = state.current;
        s.isDragging = false;
        containerRef.current.releasePointerCapture(e.pointerId);
        if (Math.abs(s.velocity) <= 2) findSnapTarget(containerRef.current);
    };

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        setTimeout(() => {
            const firstCard = el.children[0];
            el.scrollLeft = firstCard.offsetLeft - (el.clientWidth / 2) + (firstCard.offsetWidth / 2);
            updateVisuals();
        }, 50);

        state.current.raf = requestAnimationFrame(animate);

        el.addEventListener('pointerdown', onPointerDown);
        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('pointerup', onPointerUp);
        el.addEventListener('pointercancel', onPointerUp);

        return () => {
            cancelAnimationFrame(state.current.raf);
            el.removeEventListener('pointerdown', onPointerDown);
            el.removeEventListener('pointermove', onPointerMove);
            el.removeEventListener('pointerup', onPointerUp);
            el.removeEventListener('pointercancel', onPointerUp);
        };
    }, []);

    return (
        <div className="w-full my-6">
            <h1 className="text-[#801421] text-4xl font-extrabold capitalize translate-y-8">
                Choose Your Favorites!
            </h1>
            <div className="w-full h-screen flex flex-col justify-center items-center bg-[#FCFBF8] overflow-hidden">
                <div
                    ref={containerRef}
                    className="flex items-center w-full h-134 overflow-hidden cursor-grab active:cursor-grabbing touch-none"
                    style={{
                        paddingLeft: 'calc(50vw - 160px)',
                        paddingRight: 'calc(50vw - 160px)',
                    }}
                >
                    {products.map((item, idx) => (
                        <div
                            key={idx}
                            className="shrink-0 w-75 h-[460px] bg-white rounded-3xl shadow-xl relative mx-4 border border-gray-100 flex flex-col overflow-hidden select-none"
                            onDragStart={(e) => e.preventDefault()}
                        >
                            <div className="h-[70%] w-full overflow-hidden relative">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover pointer-events-none"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                                <h2 className="absolute bottom-4 left-6 text-[#FFFFFF] text-2xl font-bold tracking-tight">
                                    {item.name}
                                </h2>
                            </div>

                            <div className="h-[40%] px-6 py-4 flex flex-col justify-between bg-white text-[#333333]">
                                <div>
                                    <p className="text-[#333333] font-semibold text-md uppercase opacity-70 mb-1">
                                        {item.description}
                                    </p>
                                    <p className="text-[#333333] text-sm leading-relaxed opacity-80">
                                        Special attributes and unique abilities for this character.
                                    </p>
                                </div>

                                <button
                                    className={`w-full py-3 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer
                                    ${idx === activeIndex
                                            ? 'bg-transparent border border-gray-300 text-[#333333] hover:bg-[#801421] hover:text-[#FFFFFF] hover:border-[#A78A5C]'
                                            : 'bg-gray-50 text-gray-300 border-transparent'
                                        }
                                `}
                                >
                                    {idx === activeIndex ? `ADD TO CART — $${item.price}` : 'VIEW'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex gap-3">
                    {products.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-500 ${i === activeIndex ? 'bg-[#801421] w-8' : 'bg-gray-200 w-4'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProductSlider;