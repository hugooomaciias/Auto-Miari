/** React & Third-Party Libraries */
import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Buy Page Logic Hook
 *
 * A headless hook that abstracts the complex state management, data filtering, sorting,
 * and pagination logic for the Buy (Catalog) page. It processes the raw vehicle dataset
 * against user-selected filters and URL parameters, calculates pagination chunks,
 * and exposes clean interaction handlers to the UI.
 *
 * @hook
 * @param {Array<Object>} vehicles - The raw, unfiltered array of vehicle objects from the mock data or API.
 * @param {number} [itemsPerPage=9] - The maximum number of vehicles to display per paginated view.
 * @returns {Object} Structured payload containing categorized states, derived data, and action handlers.
 */
export const useBuyLogic = (vehicles = [], itemsPerPage = 9) => {
    // --- 2. Local UI State ---

    /**
     * URL Search Parameters
     * Retrieves query parameters from the router to initialize specific filters (e.g., ?marca=BMW).
     * @type {[URLSearchParams, Function]}
     */
    const [searchParams] = useSearchParams();

    /**
     * View Type State
     * Tracks the user's preferred layout toggle ('grid' or 'list') for the catalog.
     * @type {[string, React.Dispatch<React.SetStateAction<string>>]}
     */
    const [viewType, setViewType] = useState("grid");

    /**
     * Sort Strategy State
     * Holds the currently active sorting parameter key (e.g., 'precio_asc', 'km_desc').
     * Initialized to "destacados".
     * @type {[string, React.Dispatch<React.SetStateAction<string>>]}
     */
    const [sortBy, setSortBy] = useState("destacados");

    /**
     * Mobile Filter Sidebar State
     * Boolean flag tracking the open/closed status of the off-canvas filter menu on mobile devices.
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    /**
     * Current Pagination Page State
     * Tracks the active page number the user is viewing. Strictly 1-indexed.
     * @type {[number, React.Dispatch<React.SetStateAction<number>>]}
     */
    const [currentPage, setCurrentPage] = useState(1);

    /**
     * Complex Filter Configuration State
     * Stores the current active boundaries and selected checkbox arrays for all catalog filters.
     * Initializes specific arrays based on URL query parameters if present.
     * @type {[Object, React.Dispatch<React.SetStateAction<Object>>]}
     */
    const [filters, setFilters] = useState({
        priceMin: 0,
        priceMax: 150000,
        kmMin: 0,
        kmMax: 400000,
        brands: searchParams.get("marca") ? [searchParams.get("marca")] : [],
        models: searchParams.get("modelo") ? [searchParams.get("modelo")] : [],
        types: [],
        transmissions: [],
        fuels: [],
        years: searchParams.get("anio") ? [Number(searchParams.get("anio"))] : [],
    });

    // --- 3. Derived UI Data ---

    /**
     * Static Sort Options Configuration
     * Array of dropdown options dictating the available sorting logic branches.
     * @type {Array<Object>}
     */
    const sortOptions = useMemo(
        () => [
            { label: "Destacados", value: "destacados" },
            { label: "Precio: Menor a Mayor", value: "precio_asc" },
            { label: "Precio: Mayor a Menor", value: "precio_desc" },
            { label: "Año: Más recientes", value: "anio_desc" },
            { label: "Km: Menor kilometraje", value: "km_asc" },
        ],
        [],
    );

    /**
     * Filtered Vehicles Array
     * Memoized computation that processes the raw `vehicles` array through every active filter boundary.
     * Recalculates only when the raw data or the active `filters` payload changes to avoid heavy array iterations on every re-render.
     * @type {Array<Object>}
     */
    const filteredVehicles = useMemo(() => {
        return vehicles.filter((vehicle) => {
            // 1. Numeric Range Filters
            if (vehicle.price < filters.priceMin || vehicle.price > filters.priceMax) return false;
            if (vehicle.mileage < filters.kmMin || vehicle.mileage > filters.kmMax) return false;

            // 2. Array Match Filters (Allows multiple selections via OR logic within a category)
            if (
                filters.brands.length > 0 &&
                !filters.brands.some((b) => b.toLowerCase() === vehicle.brand.toLowerCase())
            )
                return false;

            if (
                filters.models.length > 0 &&
                !filters.models.some((m) => m.toLowerCase() === vehicle.model.toLowerCase())
            )
                return false;

            if (filters.types.length > 0 && !filters.types.includes(vehicle.type)) return false;
            if (filters.transmissions.length > 0 && !filters.transmissions.includes(vehicle.transmission)) return false;
            if (filters.fuels.length > 0 && !filters.fuels.includes(vehicle.fuelType)) return false;
            if (filters.years.length > 0 && !filters.years.includes(vehicle.year)) return false;

            return true;
        });
    }, [vehicles, filters]); // Intentionally omitting searchParams as it only sets initial state

    /**
     * Sorted & Filtered Vehicles Array
     * Memoized computation that applies the active sorting strategy to the pre-filtered vehicle pool.
     * Prevents mutating the filtered array by creating a shallow copy before sorting.
     * @type {Array<Object>}
     */
    const displayedVehicles = useMemo(() => {
        let sorted = [...filteredVehicles];
        switch (sortBy) {
            case "precio_asc":
                sorted.sort((a, b) => a.price - b.price);
                break;
            case "precio_desc":
                sorted.sort((a, b) => b.price - a.price);
                break;
            case "anio_desc":
                sorted.sort((a, b) => b.year - a.year);
                break;
            case "km_asc":
                sorted.sort((a, b) => a.mileage - b.mileage);
                break;
            default:
                break;
        }
        return sorted;
    }, [filteredVehicles, sortBy]);

    /**
     * Total Found Metric
     * The absolute length of the fully filtered and sorted vehicle array.
     * @type {number}
     */
    const totalFound = displayedVehicles.length;

    /**
     * Total Pagination Pages
     * Calculates the maximum number of pages needed. Enforces a minimum of 1 page.
     * @type {number}
     */
    const totalPages = Math.max(1, Math.ceil(totalFound / itemsPerPage));

    /**
     * Paginated Data Slice
     * Memoized extraction of exactly `itemsPerPage` objects for the currently active page.
     * Recalculates when the page number or the underlying sorted array changes.
     * @type {Array<Object>}
     */
    const paginatedVehicles = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return displayedVehicles.slice(startIndex, endIndex);
    }, [displayedVehicles, currentPage, itemsPerPage]);

    /**
     * Visible Page Numbers Array Generation
     * Computes the intelligent pagination array containing numbers and string ellipsis ("...")
     * to keep the UI clean when dealing with a high number of pages.
     * Memoized to prevent array reconstruction on unrelated UI renders.
     * @type {Array<number|string>}
     */
    const pageNumbers = useMemo(() => {
        const delta = 2;
        const range = [];
        const rangeWithDots = [];
        let previousMarker;

        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
                range.push(i);
            }
        }

        for (let i of range) {
            if (previousMarker) {
                if (i - previousMarker === 2) {
                    rangeWithDots.push(previousMarker + 1);
                } else if (i - previousMarker !== 1) {
                    rangeWithDots.push("...");
                }
            }
            rangeWithDots.push(i);
            previousMarker = i;
        }
        return rangeWithDots;
    }, [totalPages, currentPage]);

    // --- 4. Side Effects ---

    /**
     * Reset Pagination Effect
     * Automatically forces the user back to the first page whenever the underlying
     * raw vehicle payload updates or changes, ensuring valid paginated slices.
     */
    useEffect(() => {
        setCurrentPage(1);
    }, [vehicles]);

    // --- 5. Interaction Handlers ---

    /**
     * Handles switching the catalog layout toggle.
     * @param {string} newViewType - The selected layout ('grid' | 'list').
     */
    const handleViewTypeChange = useCallback((newViewType) => {
        setViewType(newViewType);
    }, []);

    /**
     * Handles updating the sorting strategy.
     * @param {string} newSortBy - The selected sort key.
     */
    const handleSortByChange = useCallback((newSortBy) => {
        setSortBy(newSortBy);
    }, []);

    /**
     * Toggles the mobile filter sidebar visibility.
     * @param {boolean} newIsFilterOpen - True to open, false to close.
     */
    const handleIsFilterOpenChange = useCallback((newIsFilterOpen) => {
        setIsFilterOpen(newIsFilterOpen);
    }, []);

    /**
     * Filter Array Toggle Handler
     * Injects or removes a specific filter value from an array-based filter category (e.g., adding "BMW" to brands).
     * @param {string} category - The state key within the filters object (e.g., "brands").
     * @param {string|number} value - The specific value to toggle.
     */
    const toggleFilterArray = useCallback((category, value) => {
        setFilters((prev) => {
            const currentArray = prev[category];
            if (currentArray.includes(value)) {
                return { ...prev, [category]: currentArray.filter((item) => item !== value) };
            } else {
                return { ...prev, [category]: [...currentArray, value] };
            }
        });
    }, []);

    /**
     * Range Filter Update Handler
     * Updates numeric boundary filters simultaneously (e.g., price slider bounds).
     * @param {string} category - The base prefix for the range (e.g., "price", "km").
     * @param {number} min - The new minimum boundary.
     * @param {number} max - The new maximum boundary.
     */
    const updateRangeFilter = useCallback((category, min, max) => {
        setFilters((prev) => ({ ...prev, [`${category}Min`]: min, [`${category}Max`]: max }));
    }, []);

    /**
     * Clear Filters Handler
     * Resets the entire filter configuration object back to its default, unrestricted state.
     */
    const clearFilters = useCallback(() => {
        setFilters({
            priceMin: 0,
            priceMax: 150000,
            kmMin: 0,
            kmMax: 400000,
            brands: [],
            models: [],
            types: [],
            transmissions: [],
            fuels: [],
            years: [],
        });
    }, []);

    /**
     * Pagination Navigation: Go To Specific Page
     * Navigates to a specific page number, enforcing boundary limits.
     * Automatically scrolls the user smoothly back to the top of the catalog for better UX.
     * @param {number} page - The target page number.
     */
    const goToPage = useCallback(
        (page) => {
            if (page >= 1 && page <= totalPages) {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [totalPages],
    );

    /**
     * Pagination Navigation: Next Page
     * Increments the current page pointer by 1.
     */
    const nextPage = useCallback(() => goToPage(currentPage + 1), [goToPage, currentPage]);

    /**
     * Pagination Navigation: Previous Page
     * Decrements the current page pointer by 1.
     */
    const prevPage = useCallback(() => goToPage(currentPage - 1), [goToPage, currentPage]);

    // --- 6. Return Object ---

    return {
        buyStates: {
            viewType,
            sortBy,
            isFilterOpen,
            currentPage,
            totalPages,
            displayedVehicles,
            paginatedVehicles,
            pageNumbers,
            totalFound,
            filters,
        },
        buyData: { sortOptions },
        buyActions: {
            handleViewTypeChange,
            handleSortByChange,
            handleIsFilterOpenChange,
            toggleFilterArray,
            updateRangeFilter,
            clearFilters,
            goToPage,
            nextPage,
            prevPage,
        },
    };
};
