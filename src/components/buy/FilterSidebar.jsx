/** React & Third-Party Libraries */
import React from 'react';

/** Components & Layouts */
import { DualRangeSlider } from './DualRangeSlider';
import { AccordionFilter } from './AccordionFilter.jsx';

/** Icons */
import {
    IconX,
    IconCurrencyEuro,
    IconRoad,
    IconBadgeFilled,
    IconCarFilled,
    IconCategoryFilled,
    IconSettingsFilled,
    IconGasStationFilled,
    IconCalendarEventFilled
} from "@tabler/icons-react";

/** Assets, Utils & Constants */
import { vehicles, getUniqueValues } from '../../data/mockData.js';

/**
 * Filter Sidebar Component
 *
 * A hybrid presentational component that is primarily visual, but calculates minimal
 * derived data (available filter options dynamically based on current selections)
 * to provide a smooth UI experience. It relies on its parent for actual filtering logic.
 *
 * @component
 * @param {Object} props
 * @param {Function} props.onClose - Handler to close the sidebar on mobile devices.
 * @param {boolean} props.isOpen - Controls the visibility of the sidebar overlay on mobile.
 * @param {Object} props.filters - The current active filter state object from the parent.
 * @param {Function} props.toggleFilter - Handler to toggle array-based filters (e.g., brands).
 * @param {Function} props.updateRangeFilter - Handler to update numeric boundary filters.
 * @param {Function} props.clearFilters - Handler to reset all filters.
 * @param {Array<Object>} [props.currentVehicles=[]] - The currently filtered vehicle array, used for dependent option derivation.
 * @returns {JSX.Element} The rendered sidebar containing sliders and accordion filters.
 */
export const FilterSidebar = ({
    onClose,
    isOpen,
    filters,
    toggleFilter,
    updateRangeFilter,
    clearFilters,
    currentVehicles = []
}) => {
    // --- 1. Local UI Logic ---

    /**
     * Brand Filtered Vehicles
     *
     * Derives a subset of the master vehicle list filtered only by the currently selected brands.
     * Used to calculate available models accurately.
     */
    const vehiclesFilteredByBrand = filters?.brands?.length > 0
        ? vehicles.filter(v => filters.brands.includes(v.brand))
        : vehicles;

    /**
     * Brand & Model Filtered Vehicles
     *
     * Derives a subset of the master vehicle list filtered by both brands and models.
     * Used to calculate the remaining available technical specifications.
     */
    const vehiclesFilteredByBrandAndModel = filters?.models?.length > 0
        ? vehiclesFilteredByBrand.filter(v => filters.models.includes(v.model))
        : vehiclesFilteredByBrand;

    /**
     * Dynamic Filter Options Dictionary
     *
     * Calculates the unique available options for each accordion dropdown.
     * Implements an intelligent cascading logic where downstream options (like models)
     * are constrained by upstream selections (like brands).
     */
    const availableFilters = {
        // Brands remain absolute to prevent them from disappearing upon selection
        brands: getUniqueValues(vehicles, 'brand'),
        // Models listen to the brand selection
        models: getUniqueValues(vehiclesFilteredByBrand, 'model'),
        // Specifications listen to both brand and model selections
        types: getUniqueValues(vehiclesFilteredByBrandAndModel, 'type'),
        transmissions: getUniqueValues(vehiclesFilteredByBrandAndModel, 'transmission'),
        fuels: getUniqueValues(vehiclesFilteredByBrandAndModel, 'fuelType'),
        years: getUniqueValues(vehiclesFilteredByBrandAndModel, 'year'),
    };

    // --- 2. Render ---

    return (
        <>
            {/* Mobile Sidebar Overlay Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>

            {/* Main Sidebar Container Wrapper */}
            <aside
                className={`fixed top-0 left-0 bottom-0 h-fit w-80 max-w-[85vw] bg-quaternary-100 rounded-2xl shadow-2xl p-6 transform transition-transform duration-300 cubic-bezier-out
                lg:relative lg:transform-none lg:shadow-none lg:w-72 xl:w-80 shrink-0 overflow-y-auto scrollbar-hide
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="p-6 lg:p-0">
                    {/* Sidebar Header Section */}
                    <div className="flex items-center justify-between mb-7">
                        <h2 className="text-xl font-extrabold text-secondary tracking-tight">Filtros</h2>

                        <button
                            onClick={clearFilters}
                            className="text-xs font-semibold text-secondary transition flex items-center gap-1.5"
                        >
                            <IconX className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Numeric Range Sliders Section */}
                    <DualRangeSlider
                        icon={IconCurrencyEuro}
                        label="Precio"
                        min={0}
                        max={100000}
                        step={500}
                        initialMin={0}
                        initialMax={60000}
                        formatSuffix="€"
                        onChange={(min, max) => updateRangeFilter('price', min, max)}
                    />

                    <DualRangeSlider
                        icon={IconRoad}
                        label="Kilometraje"
                        min={0}
                        max={300000}
                        step={5000}
                        initialMin={0}
                        initialMax={150000}
                        formatSuffix="km"
                        onChange={(min, max) => updateRangeFilter('km', min, max)}
                    />

                    {/* Checkbox Accordion Groups Section */}
                    <div className="mt-4 border-t border-quaternary-100 pt-2">
                        <AccordionFilter title="Marca" icon={IconBadgeFilled} options={availableFilters.brands} categoryKey="brands" activeFilters={filters.brands} onToggle={toggleFilter} />
                        <AccordionFilter title="Modelo" icon={IconCarFilled} options={availableFilters.models} categoryKey="models" activeFilters={filters.models} onToggle={toggleFilter} />
                        <AccordionFilter title="Tipo de vehículo" icon={IconCategoryFilled} options={availableFilters.types} categoryKey="types" activeFilters={filters.types} onToggle={toggleFilter} />
                        <AccordionFilter title="Transmisión" icon={IconSettingsFilled} options={availableFilters.transmissions} categoryKey="transmissions" activeFilters={filters.transmissions} onToggle={toggleFilter} />
                        <AccordionFilter title="Combustible" icon={IconGasStationFilled} options={availableFilters.fuels} categoryKey="fuels" activeFilters={filters.fuels} onToggle={toggleFilter} />
                        <AccordionFilter title="Año" icon={IconCalendarEventFilled} options={availableFilters.years} categoryKey="years" activeFilters={filters.years} onToggle={toggleFilter} />
                    </div>

                    {/* Mobile Only Call-to-Action Footer */}
                    <div className="lg:hidden mt-8 sticky bottom-0 bg-secondary pb-4 pt-2 border-t border-quaternary-100">
                        <button
                            onClick={onClose}
                            className="w-full bg-primary-600 hover:bg-primary-700 text-secondary font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-primary-600/20"
                        >
                            Aplicar filtros
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
