/** React & Third-Party Libraries */
import { useRef, useState, useEffect } from "react";

/**
 * Featured Vehicles Carousel Logic Hook
 *
 * Headless hook that abstracts the complex DOM layout calculations, scroll state tracking,
 * window resize listeners, and interactive pagination mechanics for the Featured Vehicles
 * horizontal carousel. By extracting this heavy DOM manipulation, the parent component
 * remains purely declarative.
 *
 * @hook
 * @param {Array} featuredVehicles - The static or fetched array of vehicle data objects to be rendered.
 * @returns {Object} Structured payload containing DOM refs, UI states, and interaction handlers.
 */
export const useFeaturedVehiclesLogic = (featuredVehicles) => {
    // --- 1. DOM Refs & Layout State ---

    /**
     * Carousel Container DOM Reference
     *
     * Persists a mutable reference to the scrolling wrapper div to allow direct,
     * high-performance DOM reads (`scrollLeft`, `clientWidth`) and writes (`scrollBy`, `scrollTo`)
     * without triggering unnecessary React renders.
     * @type {React.MutableRefObject<HTMLDivElement>}
     */
    const carouselRef = useRef(null);

    // --- 2. Local UI State ---

    /**
     * Left Scroll Boundary State
     *
     * Boolean flag indicating whether the carousel has scrolled past its absolute left edge.
     * Used to conditionally render or hide the "Previous" arrow button.
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [canScrollLeft, setCanScrollLeft] = useState(false);

    /**
     * Right Scroll Boundary State
     *
     * Boolean flag indicating whether the carousel has not yet reached its absolute right edge.
     * Used to conditionally render or hide the "Next" arrow button.
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [canScrollRight, setCanScrollRight] = useState(true);

    /**
     * Dynamic Pagination Limit
     *
     * Tracks the maximum number of pagination "dots" required based on the current
     * screen width and the number of visible cards.
     * @type {[number, React.Dispatch<React.SetStateAction<number>>]}
     */
    const [maxDots, setMaxDots] = useState(featuredVehicles.length);

    /**
     * Active Pagination Index
     *
     * Tracks which pagination "dot" is currently highlighted based on the exact
     * scroll position of the carousel.
     * @type {[number, React.Dispatch<React.SetStateAction<number>>]}
     */
    const [activeIndex, setActiveIndex] = useState(0);

    // --- 4. Side Effects ---

    /**
     * Responsive Layout Observer
     *
     * Bootstraps the initial scroll boundary calculations on mount and attaches a native
     * window resize listener. This ensures the pagination dots and boundary arrows adapt
     * flawlessly if the user rotates their mobile device or resizes their browser.
     * Cleans up the listener on unmount to prevent memory leaks.
     */
    useEffect(() => {
        checkScroll();
        window.addEventListener("resize", checkScroll);
        return () => window.removeEventListener("resize", checkScroll);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- 5. Interaction Handlers ---

    /**
     * Scroll Position Evaluator
     *
     * Performs imperative DOM calculations to determine scroll boundaries and
     * active pagination indices. It computes the exact card width (including CSS gaps)
     * and evaluates how many cards fit securely in the current viewport (`clientWidth`).
     * State is updated synchronously to keep the UI arrows and dots in perfect sync.
     *
     * @returns {void}
     */
    const checkScroll = () => {
        if (carouselRef.current && carouselRef.current.firstElementChild) {
            const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;

            // Check absolute scroll boundaries with a 5px buffer for sub-pixel rounding errors
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(Math.ceil(scrollLeft) < scrollWidth - clientWidth - 5);

            // Compute precise element width including the 24px (gap-6) tailwind margin
            const cardWidth = carouselRef.current.firstElementChild.offsetWidth + 24;

            // Calculate visible items based on current viewport container width
            const visibleItems = Math.round(clientWidth / cardWidth);

            // Determine the amount of pagination dots needed so that scrolling to the last dot
            // exactly flushes the final cards against the right boundary.
            const calculatedDots = Math.max(1, featuredVehicles.length - visibleItems + 1);
            setMaxDots(calculatedDots);

            // Calculate current active dot based on scroll progress
            let currentIndex = Math.round(scrollLeft / cardWidth);
            if (currentIndex > calculatedDots - 1) currentIndex = calculatedDots - 1;

            setActiveIndex(currentIndex);
        }
    };

    /**
     * Incremental Scroll Handler
     *
     * Imperatively scrolls the carousel left or right by exactly one card width.
     * Utilizes native smooth scrolling behavior to ensure a premium feel.
     *
     * @param {number} direction - Multiplier for scroll direction (-1 for left, 1 for right).
     * @returns {void}
     */
    const scrollCarousel = (direction) => {
        if (carouselRef.current) {
            const cardElement = carouselRef.current.firstElementChild;
            if (!cardElement) return;

            const scrollAmount = (cardElement.offsetWidth + 24) * direction;

            carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    /**
     * Absolute Scroll Handler (Pagination)
     *
     * Programmatically snaps the carousel's left edge directly to the exact pixel offset
     * of the requested card index when a pagination dot is clicked.
     *
     * @param {number} index - The zero-based index of the target card.
     * @returns {void}
     */
    const scrollToDot = (index) => {
        if (carouselRef.current) {
            const cardElement = carouselRef.current.firstElementChild;
            if (!cardElement) return;

            const cardWidth = cardElement.offsetWidth + 24;
            carouselRef.current.scrollTo({ left: cardWidth * index, behavior: "smooth" });
        }
    };

    // --- 6. Return Object ---

    return {
        carouselRef,
        featuredVehiclesStates: { canScrollLeft, canScrollRight, maxDots, activeIndex },
        featuredVehiclesActions: { checkScroll, scrollCarousel, scrollToDot },
    };
};
