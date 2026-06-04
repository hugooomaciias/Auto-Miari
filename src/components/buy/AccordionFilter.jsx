/** React & Third-Party Libraries */
import React, { useState } from 'react';

/** Icons */
import { IconChevronDown } from "@tabler/icons-react";

/**
 * Accordion Filter Group Component
 *
 * A hybrid presentational component that renders an expandable list of checkbox filters.
 * It manages a minimal local state for an internal search bar (used to filter long lists
 * of options visually) but delegates all actual dataset filtering logic back to the parent.
 *
 * @component
 * @param {Object} props
 * @param {string} props.title - The display name of the filter category (e.g., "Marca").
 * @param {React.ElementType} props.icon - The Tabler Icon component to display next to the title.
 * @param {Array<Object>} props.options - Array of available filter options containing {label, count}.
 * @param {string} props.categoryKey - The key identifying this filter in the parent's state object (e.g., "brands").
 * @param {Array<string>} props.activeFilters - Array of currently selected string labels for this category.
 * @param {Function} props.onToggle - Callback fired when a specific checkbox is toggled.
 * @returns {JSX.Element} The rendered `<details>` accordion element.
 */
export const AccordionFilter = ({ title, icon: Icon, options, categoryKey, activeFilters, onToggle }) => {
    // --- 1. Local UI Logic ---

    /**
     * Local Search Term State
     *
     * Tracks the string entered into the mini-search input to filter the visible checkboxes.
     */
    const [searchTerm, setSearchTerm] = useState('');

    /**
     * Visually Filtered Options
     *
     * Computes the subset of checkboxes to display based on the user's current search string.
     */
    const filteredOptions = options.filter(opt =>
        String(opt.label).toLowerCase().includes(searchTerm.toLowerCase())
    );

    /**
     * Dynamic Search Visibility Toggle
     *
     * Evaluates to true if there are enough options (e.g., > 5) to warrant rendering a search bar.
     */
    const needsSearch = options.length > 5;

    // --- 2. Render ---

    return (
        <details className="group border-b border-quaternary-100 last:border-0">
            {/* Accordion Header Row */}
            <summary className="flex items-center justify-between cursor-pointer py-3 text-sm font-bold text-quaternary-800 transition select-none">
                <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-primary-600 mt-0.5" /> {title}
                </span>

                <IconChevronDown className="w-4 h-4 text-quaternary-400 chevron-icon" />
            </summary>

            {/* Accordion Expanded Content Panel */}
            <div className="pb-4">
                {/* Optional Mini Search Input */}
                {needsSearch && (
                    <input
                        type="text"
                        placeholder={`Buscar ${title.toLowerCase()}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-quaternary-50 border border-quaternary-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 transition mb-3" 
                    />
                )}

                {/* Scrollable Checkbox List Container */}
                <div className="space-y-2.5 max-h-48 overflow-y-auto scrollbar-hide">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map(opt => (
                            <label key={opt.label} className="flex items-center gap-3 cursor-pointer group/check">
                                {/* Custom Checkbox Visual Wrapper */}
                                <div className="relative flex items-center justify-center">
                                    {/* Accessible Native Checkbox (Visually Hidden) */}
                                    <input
                                        type="checkbox"
                                        className="peer sr-only"
                                        checked={activeFilters.includes(opt.label)}
                                        onChange={() => onToggle(categoryKey, opt.label)}
                                    />

                                    {/* Styled Checkbox Box Component */}
                                    <div className="w-[18px] h-[18px] rounded border-[1.5px] border-quaternary-300 bg-quaternary
                                        peer-checked:bg-primary-600 peer-checked:border-primary-600
                                        peer-focus-visible:ring-2 peer-focus-visible:ring-primary-600/30 peer-focus-visible:ring-offset-1
                                        group-hover/check:border-primary-400
                                        transition-all duration-200 ease-out"
                                    ></div>

                                    {/* Animated SVG Checkmark Icon */}
                                    <svg
                                        className="absolute w-3.5 h-3.5 text-white opacity-0 scale-50 peer-checked:opacity-100 peer-checked:scale-100 transition-all duration-300 ease-out pointer-events-none" 
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>

                                {/* Option Label Text */}
                                <span className="text-sm font-medium text-quaternary-600 group-hover/check:text-quaternary-900 peer-checked:text-quaternary-900 transition-colors truncate" title={opt.label}>
                                    {opt.label}
                                </span>

                                {/* Option Availability Count Badge */}
                                <span className="text-xs text-quaternary-400 font-medium ml-auto">
                                    {opt.count}
                                </span>
                            </label>
                        ))
                    ) : (
                        <p className="text-xs text-quaternary-400 italic">No hay resultados</p>
                    )}
                </div>
            </div>
        </details>
    );
};