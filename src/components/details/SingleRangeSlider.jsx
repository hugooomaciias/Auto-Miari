import { useState, useEffect, useRef } from 'react';

export const SingleRangeSlider = ({
    min = 0,
    max = 100000,
    step = 500,
    currentValue = 0,
    onChange
}) => {
    // --- 1. Local UI Logic ---

    /**
     * Local Maximum Value State
     *
     * Tracks the right thumb's position during real-time dragging.
     */
    const [value, setValue] = useState(currentValue);

    /**
     * Visual Track DOM Reference
     *
     * Reference to the HTML element representing the colored track segment between the thumbs.
     */
    const trackRef = useRef(null);

    useEffect(() => {
        setValue(currentValue);
    }, [currentValue]);

    /**
     * CSS Track Width Calculation Effect
     *
     * Mathematically calculates the percentage positions for the left offset and the total width
     * of the active colored track whenever the local min/max values change.
     */
    useEffect(() => {
        if (trackRef.current) {
            const percent = ((value - min) / (max - min)) * 100;
            trackRef.current.style.width = `${percent}%`;
        }
    }, [value, min, max]);

    /**
     * Minimum Thumb Drag Handler
     *
     * Updates local minimum state while preventing the left thumb from crossing the right thumb.
     */
    const handleChange = (e) => {
        const newValue = Number(e.target.value);
        setValue(newValue);

        if (onChange) {
            onChange(newValue);
        }
    };

    /**
     * Number Formatter Utility
     *
     * Formats raw numeric values into localized string representations (e.g., 10000 -> "10.000").
     */
    const formatNumber = (num) => new Intl.NumberFormat('es-ES').format(num);

    return (
        <div>
            {/* Slider Track Container */}
            <div className="range-slider">
                {/* Background Track Layer */}
                <div className="range-track"></div>
                {/* Active/Colored Track Layer */}
                <div className="range-track-active" ref={trackRef}></div>

                {/* Invisible Native Input: Left/Min Thumb */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    step={step}
                    onChange={handleChange}
                />
            </div>

            {/* Footer: Dynamic Value Labels */}
            <div className="flex justify-between items-center text-xs font-semibold text-quaternary-400">
                <span>{formatNumber(value)} €</span>
                <span>{formatNumber(max)} €</span>
            </div>
        </div>
    );
};