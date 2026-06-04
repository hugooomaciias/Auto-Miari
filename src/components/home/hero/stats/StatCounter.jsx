/* React & Router */
import { useState, useRef, useEffect, useMemo } from 'react';

/**
 * Animated Statistic Counter Component
 *
 * A smart component responsible for rendering a highly performant, 60 FPS animated
 * number counter. It orchestrates its own intersection observation to trigger
 * the animation only when visible, parses mixed alphanumeric strings (e.g., "+500"),
 * and handles sub-pixel decimal rendering using requestAnimationFrame.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.stat - The statistic data payload.
 * @param {string|number} props.stat.value - The raw value to animate (can include prefixes/suffixes).
 * @param {string} props.stat.label - The descriptive label for the statistic.
 * @returns {JSX.Element} The animated counter and label UI.
 */
export const StatCounter = ({ stat }) => {
    // --- 1. Router & External Hooks ---

    /**
     * Component DOM Reference
     *
     * Persists a mutable reference to the wrapper div to attach the
     * IntersectionObserver for visibility tracking.
     * @type {React.MutableRefObject<HTMLDivElement>}
     */
    const ref = useRef(null);

    // --- 2. State Management ---

    /**
     * Counter State
     *
     * Holds the current numeric value of the animation frame.
     * Initial state is 0, representing the start of the animation sequence.
     * @type {[number, Function]}
     */
    const [count, setCount] = useState(0);

    /**
     * Visibility State
     *
     * Boolean flag indicating whether the component has entered the viewport.
     * Initial state is false. Triggers the animation effect when flipped to true.
     * @type {[boolean, Function]}
     */
    const [isVisible, setIsVisible] = useState(false);

    /**
     * String Parser & Formatter
     *
     * Parses the incoming raw string to extract numeric targets from prefixes/suffixes.
     * Memoized to prevent recalculating the regex match on every React render cycle,
     * guaranteeing referential stability for the animation effect dependencies.
     *
     * @type {{ prefix: string, target: number, suffix: string, isDecimal: boolean, isValid: boolean }}
     */
    const { prefix, target, suffix, isDecimal, isValid } = useMemo(() => {
        const match = String(stat.value).match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
        const parsedTarget = match ? parseFloat(match[2]) : 0;

        return {
            isValid: !!match,
            prefix: match ? match[1] : '',
            target: parsedTarget,
            suffix: match ? match[3] : String(stat.value),
            isDecimal: parsedTarget % 1 !== 0
        };
    }, [stat.value]);

    // --- 3. Effects & Data Fetching ---

    /**
     * Intersection Observer Initialization Effect
     *
     * Triggers on mount to attach an IntersectionObserver to the component's DOM node.
     * Updates the `isVisible` state to true when the element scrolls into view,
     * immediately disconnecting the observer to ensure the animation only fires once.
     */
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    /**
     * High-Performance Animation Effect
     *
     * Triggers when the component becomes visible and the parsed target is valid.
     * Utilizes `requestAnimationFrame` to perform a smooth, 60 FPS ease-out transition 
     * from 0 to the target number. Calculates intermediate values based on timestamps.
     * Implements strict cleanup to cancel pending frames if the component unmounts,
     * preventing memory leaks.
     */
    useEffect(() => {
        if (!isVisible || !isValid || target === 0) return;

        let startTime = null;
        let animationFrameId = null;
        const duration = 2000;

        /**
         * Frame Tick Callback
         *
         * @param {number} timestamp - The precise time the frame fired.
         */
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            const ease = 1 - Math.pow(1 - percentage, 4);
            const currentCount = ease * target;

            setCount(isDecimal ? parseFloat(currentCount.toFixed(1)) : Math.floor(currentCount));

            if (percentage < 1) {
                animationFrameId = requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [isVisible, target, isDecimal, isValid]);

    // --- 4. Handlers & Business Logic ---


    // --- 6. Render ---
    return (
        <div ref={ref} className="text-center">
            {/* Numeric Value Display */}
            <p className="text-3xl md:text-4xl font-extrabold text-quaternary tracking-tight">
                {/* Conditional Render: Valid vs Raw Value */}
                {isValid ? `${prefix}${count}${suffix}` : stat.value}
            </p>

            {/* Statistic Label */}
            <p className="text-quaternary-400 text-sm mt-1.5 font-medium">{stat.label}</p>
        </div>
    );
};