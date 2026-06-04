/* React & Router */
import { useState, useRef, useEffect } from 'react';

/* Third-Party Libraries */
import { IconChevronDown, IconCheck, IconSearch } from "@tabler/icons-react";

/**
 * CustomSelect Component
 *
 * A highly customizable dropdown select component that supports an internal search
 * feature. It manages complex internal state for its open/closed status and search
 * term, handles asynchronous focus events, and provides robust click-outside detection
 * to improve user experience.
 *
 * @component
 * @param {Object} props - The component properties.
 * @param {string} props.label - The optional label displayed above the select field.
 * @param {Array<{label: string, value: string|number}>} props.options - Array of available options.
 * @param {string|number} props.value - The currently selected value.
 * @param {function} props.onChange - Callback fired when a new option is selected.
 * @param {string} props.placeholder - Text displayed when no option is selected.
 * @param {boolean} [props.disabled=false] - Whether the select is disabled.
 * @param {boolean} [props.searchable=false] - Whether to render an internal search input to filter options.
 * @returns {JSX.Element} The rendered custom select component.
 */
export const CustomSelect = ({ label, options, value, onChange, placeholder, disabled, searchable = false }) => {
    // --- 1. Router & External Hooks ---
    
    /**
     * @type {React.MutableRefObject<HTMLDivElement>} dropdownRef - Reference to the main dropdown container to detect outside clicks.
     */
    const dropdownRef = useRef(null);

    /**
     * @type {React.MutableRefObject<HTMLInputElement>} searchInputRef - Reference to the internal search input to handle auto-focusing.
     */
    const searchInputRef = useRef(null);

    // --- 2. State Management ---

    /**
     * UI State: isOpen
     * Tracks whether the dropdown menu is currently expanded.
     * Initial state is false (closed).
     */
    const [isOpen, setIsOpen] = useState(false);

    /**
     * Form State: searchTerm
     * Holds the current text entered into the internal search input to filter options.
     * Initial state is an empty string.
     */
    const [searchTerm, setSearchTerm] = useState("");

    // --- 3. Effects & Data Fetching ---

    /**
     * Click-Outside Detection Effect
     * Triggers ONCE on mount to attach a mousedown event listener.
     * Checks if the user clicked outside the `dropdownRef` boundaries. If so, it closes the dropdown and resets the search term.
     */
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchTerm("");
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    /**
     * Auto-Focus Effect
     * Triggers whenever the `isOpen` or `searchable` state changes.
     * Automatically focuses the internal search input field shortly after the dropdown opens to enhance keyboard accessibility.
     */
    useEffect(() => {
        if (isOpen && searchable && searchInputRef.current) {
            setTimeout(() => {
                searchInputRef.current.focus();
            }, 50); 
        }
    }, [isOpen, searchable]);

    // --- 4. Handlers & Business Logic ---

    /**
     * Toggles the dropdown menu's open state.
     * Prevents event propagation if triggered via a nested click. Only operates if the component is not disabled.
     * 
     * @param {React.MouseEvent} e - The mouse click event.
     * @returns {void}
     */
    const toggleMenu = (e) => {
        if (e) e.stopPropagation();
        if (!disabled) setIsOpen((prev) => !prev);
    };

    /**
     * Handles the selection of a dropdown option.
     * Triggers the parent's `onChange` callback, closes the dropdown, and resets the internal search state.
     * 
     * @param {string|number} selectedValue - The value of the chosen option.
     * @returns {void}
     */
    const handleSelection = (selectedValue) => {
        onChange(selectedValue);
        setIsOpen(false);
        setSearchTerm(""); 
    };

    // --- 5. Render Helpers / Constants ---

    /**
     * @constant {Object|undefined} selectedOption - Finds the full option object corresponding to the currently selected `value`.
     */
    const selectedOption = options.find(opt => opt.value === value);

    /**
     * @constant {Array<Object>} filteredOptions - Derived array of options filtered dynamically by the `searchTerm`.
     */
    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // --- 6. Render ---
    return (
        <div className={`relative w-full shrink-0 ${isOpen ? 'z-50' : 'z-10'}`} ref={dropdownRef}>
            {/* Conditional Render: Field Label */}
            {label && (
                <label className="block text-xs font-semibold text-quaternary-400 mb-1.5 px-1 uppercase tracking-wider">
                    {label}
                </label>
            )}

            {/* Dropdown Trigger Button */}
            <button
                type="button"
                disabled={disabled}
                onClick={toggleMenu}
                className={`input-secondary ${
                    disabled ? 'opacity-50 cursor-not-allowed' : 'text-quaternary-900 cursor-pointer'
                }`}
            >
                {/* Selected Value or Placeholder Render */}
                <span className="truncate">
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                
                {/* Chevron Icon Container */}
                <IconChevronDown className={`w-4 h-4 text-quaternary-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Conditional Render: Dropdown Menu Content */}
            {isOpen && !disabled && (
                <div className="absolute top-full left-0 z-50 w-full mt-2 bg-white border border-quaternary-100 rounded-xl shadow-xl max-h-60 flex flex-col animate-in fade-in zoom-in-95 duration-200 origin-top overflow-hidden">
                    
                    {/* Conditional Render: Internal Search Input */}
                    {searchable && (
                        <div
                            className="p-2 border-b border-quaternary-100 bg-quaternary-50/50 sticky top-0 z-10"
                            onMouseDown={(e) => e.stopPropagation()}
                        >
                            {/* Search Input Field */}
                            <div className="relative">
                                <IconSearch className="absolute left-2.5 top-2.5 w-4 h-4 text-quaternary-400" />
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    placeholder="Buscar..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-white border border-quaternary-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 text-quaternary-900"
                                />
                            </div>
                        </div>
                    )}

                    {/* Filtered Options List Wrapper */}
                    <div className="overflow-y-auto custom-scrollbar">
                        
                        {/* Conditional Render: Empty State vs Options Map */}
                        {filteredOptions.length === 0 ? (
                            <div className="px-4 py-4 text-sm text-quaternary-500 text-center">No hay resultados</div>
                        ) : (
                            <div className="flex flex-col py-1">
                                {filteredOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleSelection(option.value);
                                        }}
                                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                                            value === option.value 
                                            ? 'bg-primary-50 text-primary-700 font-semibold' 
                                            : 'text-quaternary-700 hover:bg-quaternary-50 hover:text-quaternary-900'
                                        }`}
                                    >
                                        <span className="truncate">{option.label}</span>
                                        {/* Conditional Render: Active Selection Checkmark */}
                                        {value === option.value && <IconCheck className="w-4 h-4 text-primary-600 shrink-0 ml-2" />}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}