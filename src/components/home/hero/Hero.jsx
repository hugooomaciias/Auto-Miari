/* React & Router */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* Third-Party Libraries */
import { DatePicker } from "react-datepicker";
import { IconSearch } from "@tabler/icons-react";

/* Components & Layouts */
import { CustomSelect } from '../../common/CustomSelect.jsx';

/* Icons, Assets & Constants */
import "../../../styles/datepicker.css";

import { vehicles, getAvailableBrandOptions, getAvailableModelOptions } from '../../../data/mockData.js';

/**
 * Hero Component
 *
 * This component acts as the main landing and search orchestration layer. It handles complex
 * business logic, including state management for dual-mode searching (Buy vs Rent), asynchronous
 * side effects for fetching external API data (NHTSA vehicle data), and dynamic routing to
 * parameter-driven search result pages. It serves as a "Smart Container" component orchestrating
 * data flow for the UI.
 *
 * @component
 * @returns {JSX.Element} The rendered Hero component containing the background and dynamic search form.
 */
export const Hero = () => {
    // --- 1. Router & External Hooks ---

    /**
     * @type {function} navigate - React Router navigation hook for redirecting with URL parameters.
     */
    const navigate = useNavigate();

    // --- 2. State Management ---

    /**
     * UI State: activeTab
     * Holds the currently selected search mode.
     * Initial state is 'comprar' (Buy).
     */
    const [activeTab, setActiveTab] = useState('comprar');

    /**
     * API Data State: availableBrands
     * Holds the array of vehicle brands fetched from the NHTSA API.
     * Initial state is an empty array.
     */
    const [availableBrands, setAvailableBrands] = useState([]);

    /**
     * API Data State: availableModels
     * Holds the array of vehicle models fetched from the NHTSA API based on the selected brand.
     * Initial state is an empty array.
     */
    const [availableModels, setAvailableModels] = useState([]);

    /**
     * Buy Form State: selectedBrand
     * Holds the currently selected vehicle brand from the dropdown.
     * Initial state is an empty string.
     */
    const [selectedBrand, setSelectedBrand] = useState('');

    /**
     * Buy Form State: selectedModel
     * Holds the currently selected vehicle model from the dropdown.
     * Initial state is an empty string.
     */
    const [selectedModel, setSelectedModel] = useState('');

    /**
     * Buy Form State: selectedYear
     * Holds the currently selected vehicle year.
     * Initial state is an empty string.
     */
    const [selectedYear, setSelectedYear] = useState('');

    /**
     * Buy Form State: selectedPrice
     * Holds the currently selected maximum price.
     * Initial state is an empty string.
     */
    const [selectedPrice, setSelectedPrice] = useState('');

    /**
     * Rent Form State: rentLocation
     * Holds the user-entered pickup location for renting.
     * Initial state is an empty string.
     */
    const [rentLocation, setRentLocation] = useState('');

    /**
     * Rent Form State: rentStartDate
     * Holds the selected pickup date for renting.
     * Initial state is null.
     */
    const [rentStartDate, setRentStartDate] = useState(null);

    /**
     * Rent Form State: rentEndDate
     * Holds the selected drop-off date for renting.
     * Initial state is null.
     */
    const [rentEndDate, setRentEndDate] = useState(null);

    /**
     * Rent Form State: selectedRentType
     * Holds the currently selected vehicle type for renting.
     * Initial state is an empty string.
     */
    const [selectedRentType, setSelectedRentType] = useState('');

    // --- 3. Effects & Data Fetching ---

    const brandOptions = getAvailableBrandOptions(vehicles);

    // Obtenemos los modelos filtrados por la marca seleccionada
    const modelOptions = getAvailableModelOptions(vehicles, selectedBrand);

    // --- 4. Handlers & Business Logic ---

    /**
     * Handles changes to the Brand selection dropdown.
     * Resets the model state and fetches new models for the selected brand from the API.
     * Handles asynchronous data fetching based on user interaction.
     *
     * @param {string} brandValue - The selected vehicle brand string identifier.
     * @returns {void}
     */
    const handleBrandChange = (brandValue) => {
        setSelectedBrand(brandValue);
        setSelectedModel('');
    };

    /**
     * Executes the primary search action.
     * Constructs URL parameters based on the active tab (Buy or Rent) and navigates to the target route.
     * Orchestrates routing logic and prevents empty parameters from polluting the URL.
     *
     * @returns {void}
     */
    const handleSearch = () => {
        const params = new URLSearchParams();

        if (activeTab === 'comprar') {
            if (selectedBrand) params.append('marca', selectedBrand);
            if (selectedModel) params.append('modelo', selectedModel);
            if (selectedYear) params.append('anio', selectedYear);
            if (selectedPrice) params.append('precioMax', selectedPrice);

            navigate(`/comprar?${params.toString()}`);
        }
    };

    // --- 5. Render Helpers / Constants ---

    /**
     * @constant {number} currentYear - The current calendar year, dynamically evaluated.
     */
    const currentYear = new Date().getFullYear();

    /**
     * @constant {Array<number>} YEARS - Generates an array of years from the current year back to 1999.
     */
    const YEARS = Array.from({ length: currentYear - 1999 }, (_, i) => currentYear - i);

    /**
     * @constant {Array<Object>} yearOptions - Formatted mapping of year integers into dropdown options.
     */
    const yearOptions = [
        { label: 'Cualquier año', value: '' },
        ...YEARS.map(y => ({ label: String(y), value: String(y) }))
    ];

    /**
     * @constant {Array<Object>} priceOptions - Static price tier definitions.
     */
    const priceOptions = [
        { label: 'Sin límite', value: '' },
        { label: 'Hasta 15.000 €', value: '15000' },
        { label: 'Hasta 25.000 €', value: '25000' },
        { label: 'Hasta 35.000 €', value: '35000' },
        { label: 'Hasta 50.000 €', value: '50000' }
    ];

    /**
     * @constant {Array<Object>} rentTypeOptions - Static vehicle categorization for renting.
     */
    const rentTypeOptions = [
        { label: 'Cualquiera', value: '' },
        { label: 'Compacto', value: 'compacto' },
        { label: 'Familiar / SUV', value: 'suv' },
        { label: 'Furgoneta', value: 'furgoneta' },
        { label: 'Premium', value: 'premium' }
    ];

    // --- 6. Render ---
    return (
        <section id="hero" className="relative min-h-[92vh] flex items-center justify-center">
            {/* Hero Background & Overlays */}
            <div className="absolute inset-0 overflow-hidden z-0">
                <img src="https://picsum.photos/seed/nightdrive/1920/1080" alt="" className="w-full h-full object-cover" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/95 via-secondary-800/90 to-secondary-700/80"></div>

                {/* Decorative Elements */}
                <div className="absolute top-1/4 right-[10%] w-[500px] h-[500px] bg-primary-600/8 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-[10%] left-[5%] w-80 h-80 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute top-[15%] left-[15%] w-40 h-40 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>
            </div>

            {/* Foreground Content Wrapper */}
            <div className="relative z-10 max-w-7xl px-4 sm:px-8 w-full pt-28 pb-16 flex flex-col items-center">
                {/* Hero Header Context */}
                <div className="hero-stagger max-w-3xl text-center flex flex-col items-center">
                    {/* Main Title */}
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-quaternary leading-[1.08] tracking-tight mb-6">
                        Encuentra tu<br />
                        <span className="bg-gradient-to-r from-rose-400 via-primary-600 to-rose-600 bg-clip-text text-transparent">vehículo perfecto</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg sm:text-xl text-quaternary-300 max-w-xl mb-12 leading-relaxed">
                        Compra o tasa tu vehículo con la plataforma líder del mercado. Experiencia premium, transparencia total.
                    </p>
                </div>

                {/* Search Form Wrapper */}
                <div className="hero-stagger bg-secondary rounded-2xl shadow-2xl shadow-black/10 p-3 sm:p-4 max-w-5xl mt-2">
                    {/* Form Inputs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                        {/* Conditional Render: Buy Form vs Rent Form */}
                        {activeTab === 'comprar' ? (
                            <>
                                {/* Buy Form Inputs Block */}
                                <CustomSelect
                                    label="Marca"
                                    options={brandOptions}
                                    value={selectedBrand}
                                    onChange={handleBrandChange}
                                    placeholder="Seleccionar"
                                    searchable
                                />

                                <CustomSelect
                                    label="Modelo"
                                    options={modelOptions}
                                    value={selectedModel}
                                    onChange={setSelectedModel}
                                    placeholder="Seleccionar"
                                    searchable
                                />

                                <CustomSelect
                                    label="Año"
                                    options={yearOptions}
                                    value={selectedYear}
                                    onChange={setSelectedYear}
                                    placeholder="Cualquiera"
                                />

                                <CustomSelect
                                    label="Precio máx."
                                    options={priceOptions}
                                    value={selectedPrice}
                                    onChange={setSelectedPrice}
                                    placeholder="Sin límite"
                                />
                            </>
                        ) : (
                            <>
                                {/* Rent Form Inputs Block */}
                                <div>
                                    <span className="block text-xs font-semibold text-quaternary-400 mb-1.5 px-1 uppercase tracking-wider">Localización</span>

                                    <input
                                        type="text"
                                        id="rentUbicacion"
                                        name="rentUbicacion"
                                        placeholder="Málaga"
                                        value={rentLocation}
                                        onChange={(e) => setRentLocation(e.target.value)}
                                        className="input-secondary"
                                    />
                                </div>

                                <div>
                                    <span className="block text-xs font-semibold text-quaternary-400 mb-1.5 px-1 uppercase tracking-wider">Recogida</span>

                                    <DatePicker
                                        id="rentStartDate"
                                        selected={rentStartDate}
                                        onChange={(date) => setRentStartDate(date)}
                                        wrapperClassName="w-full"
                                        maxLength={10}
                                        dateFormat="dd/MM/yyyy"
                                        placeholderText="20/10/2026"
                                        className="input-secondary"
                                        showMonthDropdown
                                        showYearDropdown
                                        dropdownMode="select"
                                        portalId="root-portal"
                                        popperClassName="main-datepicker-theme"
                                    />
                                </div>

                                <div>
                                    <span className="block text-xs font-semibold text-quaternary-400 mb-1.5 px-1 uppercase tracking-wider">Devolución</span>

                                    <DatePicker
                                        id="rentEndDate"
                                        selected={rentEndDate}
                                        onChange={(date) => setRentEndDate(date)}
                                        wrapperClassName="w-full"
                                        maxLength={10}
                                        dateFormat="dd/MM/yyyy"
                                        placeholderText="27/10/2026"
                                        className="input-secondary"
                                        showMonthDropdown
                                        showYearDropdown
                                        dropdownMode="select"
                                        portalId="root-portal"
                                        popperClassName="main-datepicker-theme"
                                    />
                                </div>

                                <CustomSelect label="Vehículo" options={rentTypeOptions} value={selectedRentType} onChange={setSelectedRentType} placeholder="Cualquiera" />
                            </>
                        )}

                        {/* Search Action Button Block */}
                        <div className="flex items-end">
                            <button onClick={handleSearch} className="w-full h-11 bg-primary-600 hover:bg-primary-700 text-quaternary font-semibold rounded-xl px-6 py-3 transition-colors flex items-center justify-between gap-2 shadow-lg shadow-primary-600/20 active:scale-[0.97]">
                                <IconSearch className="w-4 h-4" />
                                Buscar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}