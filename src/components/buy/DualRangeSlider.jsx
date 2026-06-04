/** React & Third-Party Libraries */
import { useState, useEffect, useRef } from 'react';

/** Icons */
import { IconCurrencyEuro } from "@tabler/icons-react";

/**
 * Dual Range Slider Component
 *
 * A hybrid presentational component that visually represents and allows manipulation
 * of a numeric range. It maintains local state for real-time slider dragging visuals
 * but defers the actual filtering logic to the parent component via the `onChange` callback
 * upon interaction completion to prevent excessive re-renders.
 *
 * @component
 * @param {Object} props
 * @param {React.ElementType} [props.icon=IconCurrencyEuro] - Icon component to display next to the label.
 * @param {string} [props.label="Precio"] - Text label for the slider (e.g., "Precio", "Kilometraje").
 * @param {number} [props.min=0] - The absolute minimum allowable value.
 * @param {number} [props.max=100000] - The absolute maximum allowable value.
 * @param {number} [props.step=500] - The numeric increment/decrement step size.
 * @param {number} [props.currentMin=0] - The currently selected minimum value passed down from parent state.
 * @param {number} [props.currentMax=60000] - The currently selected maximum value passed down from parent state.
 * @param {string} [props.formatSuffix="€"] - A suffix appended to the displayed values (e.g., "€", "km").
 * @param {Function} props.onChange - Callback fired only when the user finishes sliding (onMouseUp/onTouchEnd).
 * @returns {JSX.Element} The rendered dual-thumb range slider interface.
 */
export const DualRangeSlider = ({
    icon: Icon = IconCurrencyEuro,
    label = "Precio",
    min = 0,
    max = 100000,
    step = 500,
    currentMin = 0,
    currentMax = 60000,
    formatSuffix = "€",
    onChange
}) => {
    // --- 1. Local UI Logic ---

    /**
     * Local Minimum Value State
     *
     * Tracks the left thumb's position during real-time dragging.
     */
    const [minValue, setMinValue] = useState(currentMin);

    /**
     * Local Maximum Value State
     *
     * Tracks the right thumb's position during real-time dragging.
     */
    const [maxValue, setMaxValue] = useState(currentMax);

    /**
     * Visual Track DOM Reference
     *
     * Reference to the HTML element representing the colored track segment between the thumbs.
     */
    const trackRef = useRef(null);

    /**
     * External State Synchronization Effect
     *
     * Synchronizes local dragging state with parent state overrides (e.g., when a "Clear Filters" action occurs).
     */
    useEffect(() => {
        setMinValue(currentMin);
        setMaxValue(currentMax);
    }, [currentMin, currentMax]);

    /**
     * CSS Track Width Calculation Effect
     *
     * Mathematically calculates the percentage positions for the left offset and the total width 
     * of the active colored track whenever the local min/max values change.
     */
    useEffect(() => {
        if (trackRef.current) {
            const minPercent = ((minValue - min) / (max - min)) * 100;
            const maxPercent = ((maxValue - min) / (max - min)) * 100;
            trackRef.current.style.left = `${minPercent}%`;
            trackRef.current.style.width = `${maxPercent - minPercent}%`;
        }
    }, [minValue, maxValue, min, max]);

    /**
     * Minimum Thumb Drag Handler
     *
     * Updates local minimum state while preventing the left thumb from crossing the right thumb.
     */
    const handleMinChange = (e) => {
        const value = Math.min(Number(e.target.value), maxValue - step);
        setMinValue(value);
    };

    /**
     * Maximum Thumb Drag Handler
     *
     * Updates local maximum state while preventing the right thumb from crossing the left thumb.
     */
    const handleMaxChange = (e) => {
        const value = Math.max(Number(e.target.value), minValue + step);
        setMaxValue(value);
    };

    /**
     * Interaction Completion Handler
     *
     * Fires the parent's `onChange` callback only when dragging stops, preventing layout thrashing during drag.
     */
    const handleInteractionEnd = () => {
        if (onChange) {
            onChange(minValue, maxValue);
        }
    };

    /**
     * Number Formatter Utility
     *
     * Formats raw numeric values into localized string representations (e.g., 10000 -> "10.000").
     */
    const formatNumber = (num) => new Intl.NumberFormat('es-ES').format(num);

    // --- 2. Render ---

    return (
        <div className="mt-5">
            {/* Header: Icon & Label */}
            <label className="flex items-center gap-2 text-sm font-bold text-quaternary-800">
                <Icon className="w-4 h-4 text-primary-600" /> {label}
            </label>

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
                    value={minValue}
                    step={step}
                    onChange={handleMinChange}
                    onMouseUp={handleInteractionEnd}
                    onTouchEnd={handleInteractionEnd}
                />

                {/* Invisible Native Input: Right/Max Thumb */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={maxValue}
                    step={step}
                    onChange={handleMaxChange}
                    onMouseUp={handleInteractionEnd}
                    onTouchEnd={handleInteractionEnd}
                />
            </div>

            {/* Footer: Dynamic Value Labels */}
            <div className="flex justify-between text-xs font-semibold text-quaternary-600">
                <span>{formatNumber(minValue)} {formatSuffix}</span>
                <span>{formatNumber(maxValue)} {formatSuffix}</span>
            </div>
        </div>
    );
};
