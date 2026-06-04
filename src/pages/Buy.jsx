/** Contexts, Hooks & Services */
import { useBuyLogic } from '../hooks/components/buy/useBuyLogic';

/** Components & Layouts */
import { FilterSidebar } from '../components/buy/FilterSidebar';
import VehicleCard from '../components/common/VehicleCard';
import { CustomSelect } from '../components/common/CustomSelect.jsx';

/** Icons */
import { SlidersHorizontal } from 'lucide-react';
import { IconChevronLeft, IconChevronRight, IconLayoutGrid, IconListFilled } from "@tabler/icons-react";

/** Assets, Utils & Constants */
import { vehicles } from '../data/mockData';

/**
 * Buy (Catalog) Page Component
 *
 * A purely presentational, headless-consumer component responsible for rendering
 * the main vehicle catalog UI. It delegates all complex state management, data filtering,
 * and pagination mathematics to its dedicated `useBuyLogic` hook.
 *
 * @component
 * @returns {JSX.Element} The fully rendered catalog layout including sidebar and grid.
 */
export const Buy = () => {
    // --- 1. Logic Hook Extraction ---

    /**
     * Headless Hook Destructuring
     * Extracts reactive UI states, computed catalog data, and interaction handlers
     * from the `useBuyLogic` custom hook.
     */
    const { buyStates, buyData, buyActions } = useBuyLogic(vehicles);

    const {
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
    } = buyStates;
    const { sortOptions } = buyData;
    const {
        handleViewTypeChange,
        handleSortByChange,
        handleIsFilterOpenChange,
        toggleFilterArray,
        updateRangeFilter,
        clearFilters,
        goToPage,
        nextPage,
        prevPage,
    } = buyActions;

    // --- 2. Render ---

    return (
        <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Breadcrumb Navigation */}
            <div className="mb-6 flex items-center gap-2 text-sm text-quaternary-500 font-medium">
                <a href="/" className="hover:text-primary-600 transition">Inicio</a>
                <IconChevronRight className="w-3 h-3" />
                <span className="text-quaternary-900 font-semibold">Comprar</span>
            </div>

            {/* Main Layout Wrapper */}
            <div className="flex gap-8 relative">
                
                {/* Desktop & Mobile Off-Canvas Filter Sidebar */}
                <FilterSidebar
                    isOpen={isFilterOpen}
                    onClose={() => handleIsFilterOpenChange(false)}
                    filters={filters}
                    toggleFilter={toggleFilterArray}
                    updateRangeFilter={updateRangeFilter}
                    clearFilters={clearFilters}
                    currentVehicles={displayedVehicles}
                />

                {/* Main Results Section */}
                <section className="flex-1 min-w-0">
                    
                    {/* Header: Title, Count, and Display Controls */}
                    <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                        {/* Title & Total Count */}
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight mb-1">Vehículos</h1>
                            <p className="text-quaternary-500 font-medium">
                                {totalFound} vehículos encontrados
                            </p>
                        </div>

                        {/* Interactive UI Controls Wrapper */}
                        <div className="flex items-center gap-3">
                            {/* Mobile Sidebar Trigger Button */}
                            <button
                                onClick={() => handleIsFilterOpenChange(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-quaternary-200 rounded-xl text-sm font-semibold text-quaternary-700 hover:bg-quaternary-50 transition"
                            >
                                <SlidersHorizontal className="w-4 h-4" /> Filtros
                            </button>

                            {/* View Type Toggle (Grid / List) */}
                            <div className="flex items-center bg-quaternary-100 rounded-xl p-1">
                                <button
                                    onClick={() => handleViewTypeChange('grid')}
                                    className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all ${
                                        viewType === 'grid' ? 'bg-quaternary shadow-sm text-quaternary-900' : 'text-quaternary-400 hover:text-quaternary-600'
                                    }`}
                                    aria-label="Vista cuadrícula"
                                >
                                    <IconLayoutGrid className="w-5 h-5" />
                                </button>

                                <button
                                    onClick={() => handleViewTypeChange('list')}
                                    className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all ${
                                        viewType === 'list' ? 'bg-quaternary shadow-sm text-quaternary-900' : 'text-quaternary-400 hover:text-quaternary-600'
                                    }`}
                                    aria-label="Vista lista"
                                >
                                    <IconListFilled className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Sorting Dropdown Menu */}
                            <div className="w-64">
                                <CustomSelect
                                    options={sortOptions}
                                    value={sortBy}
                                    onChange={handleSortByChange}
                                    placeholder="Ordenar por"
                                    searchable={false}
                                />
                            </div>
                        </div>
                    </header>

                    {/* Catalog Display Grid/List */}
                    <div className={viewType === 'list' ? 'flex flex-col gap-6' : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'}>
                        {paginatedVehicles.map(vehicle => (
                            <VehicleCard key={vehicle.id} vehicle={vehicle} viewType={viewType} />
                        ))}
                    </div>

                    {/* Pagination Controls Footer */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2 mt-12">
                            {/* Previous Page Button */}
                            <button
                                onClick={prevPage}
                                disabled={currentPage === 1}
                                className="w-9 h-10 flex items-center justify-center rounded-lg border border-secondary/20 text-primary-600 hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <IconChevronLeft className="w-5 h-5" />
                            </button>

                            {/* Dynamically Rendered Page Numbers */}
                            {pageNumbers.map((number, index) => (
                                <button
                                    key={index}
                                    onClick={() => number !== '...' && goToPage(number)}
                                    disabled={number === '...'}
                                    className={`w-9 h-10 flex items-center justify-center rounded-lg font-semibold text-sm transition-all ${
                                        currentPage === number
                                            ? 'bg-primary-600 text-white shadow-md'
                                            : number === '...'
                                                ? 'border-transparent text-quaternary-500 cursor-default'
                                                : 'border border-secondary/20 text-primary-600 hover:bg-primary/5'
                                    }`}
                                >
                                    {number}
                                </button>
                            ))}

                            {/* Next Page Button */}
                            <button
                                onClick={nextPage}
                                disabled={currentPage === totalPages}
                                className="w-9 h-10 flex items-center justify-center rounded-lg border border-secondary/20 text-primary-600 hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <IconChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
