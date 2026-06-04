/** React & Router */
import { useState } from 'react';
import { Link } from "react-router-dom";

/** Components & Layouts */
import { ScrollingText } from "../common/ScrollingText.jsx";

/** Icons, Assets & Constants */
import {
    IconHeart,
    IconRoad,
    IconAutomaticGearboxFilled,
    IconManualGearboxFilled,
    IconCarDoor,
    IconGasStationFilled,
    IconPlugConnected
} from "@tabler/icons-react";

/**
 * Universal Vehicle Card Component
 *
 * A highly reusable, smart container component responsible for rendering individual vehicle
 * data in either a dense list layout or a visually prominent grid card. It manages its own
 * localized interaction state (like favoring a vehicle) and computes localized render variables
 * (like price formatting and badge colors) before delegating to the DOM.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.vehicle - The vehicle data payload containing specs, pricing, and images.
 * @param {string} [props.viewType='grid'] - Layout toggle ('grid' | 'list') dictating the visual structure.
 * @param {string} [props.className=''] - Optional Tailwind classes to inject into the root wrapper.
 * @returns {JSX.Element} The fully constructed vehicle card UI.
 */
export default function VehicleCard({ vehicle, viewType = 'grid', className = '' }) {
    // --- 2. State Management ---

    /**
     * User Favorite State
     *
     * Holds a boolean flag indicating whether the user has toggled this specific vehicle
     * as a "favorite". Initial state is false. Determines the active styling of the heart icon.
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [isFavorite, setIsFavorite] = useState(false);

    // --- 4. Handlers & Business Logic ---

    /**
     * Favorite Toggle Handler
     *
     * Flips the localized favorite state when the user interacts with the heart button.
     * In a production environment, this would also dispatch an asynchronous API call to
     * sync the user's saved vehicles payload. Stops event propagation.
     *
     * @param {React.MouseEvent<HTMLButtonElement>} e - The click event payload.
     * @returns {void}
     */
    const toggleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsFavorite(!isFavorite);
    };

    // --- 5. Render Helpers / Constants ---

    /**
     * Background color for the vehicle's overlay badge.
     * Falls back to the primary brand color if not strictly provided in the payload.
     * @type {string}
     */
    const badgeColor = vehicle.badge?.colorClass || 'bg-primary-600';

    /**
     * Text color for the vehicle's overlay badge.
     * Falls back to the primary brand color if not strictly provided in the payload.
     * @type {string}
     */
    const textColor = vehicle.badge?.textColor || 'text-quaternary';

    /**
     * Fully localized and formatted price string (e.g., "15.000 €").
     * @type {string}
     */
    const priceFormatted = new Intl.NumberFormat('es-ES').format(vehicle.price) + ' €';

    /**
     * Fully localized and formatted mileage string (e.g., "10.500 km").
     * Uses a strict fallback for brand new cars to ensure readability ("0 km").
     * @type {string}
     */
    const kmFormatted = vehicle.mileage === 0 ? '0 km' : new Intl.NumberFormat('es-ES').format(vehicle.mileage) + ' km';

    // --- 6. Render ---

    return (
        <article
            className={`group bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex
            ${viewType === 'list' ? 'flex-col sm:flex-row' : 'flex-col'} ${className}`}
        >
            {/* Visual Asset Container */}
            <div className={`relative overflow-hidden bg-quaternary-100 shrink-0
                ${viewType === 'list' ? 'w-full sm:w-72 lg:w-80 aspect-video sm:aspect-auto' : 'aspect-[4/3] w-full'}`}
            >
                <img
                    src="https://picsum.photos/seed/car1/1200/600"
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width="600"
                    height="400"
                />

                {/* Conditional Render: Marketing Badge */}
                {vehicle.badge && (
                    <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow-md ${badgeColor} ${textColor}`}>
                        {vehicle.badge.text}
                    </span>
                )}

                {/* Interaction Button: Add to Favorites */}
                <button
                    className={`fav-btn absolute top-3 right-3 w-9 h-9 bg-quaternary/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-quaternary transition shadow-sm ${isFavorite ? 'active' : ''}`}
                    onClick={toggleFavorite}
                    aria-label="Añadir a favoritos"
                >
                    <IconHeart className={`w-[18px] h-[18px] ${isFavorite ? 'text-primary-600 fill-primary-600' : 'text-quaternary-400'}`} />
                </button>
            </div>

            {/* Content Details Block */}
            <div className={`flex flex-col flex-1 p-5 ${viewType === 'list' ? 'sm:p-6' : ''}`}>
                {/* Title & Price Header */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                    <ScrollingText text={vehicle.title || `${vehicle.brand} ${vehicle.model}`} className="font-bold text-quaternary-900 text-lg leading-tight" />
                    <p className="text-xl font-extrabold text-primary-600 whitespace-nowrap">{priceFormatted}</p>
                </div>

                {/* Secondary Specs Meta */}
                <p className="text-xs text-quaternary-500 font-medium mb-4">
                    {vehicle.year} • {vehicle.fuelType} • {vehicle.power} CV • {vehicle.type}
                </p>

                {/* Content Footer: Specs Grid & CTA */}
                <div className={`mt-auto flex ${viewType === 'list' ? 'flex-col sm:flex-row sm:items-end justify-between gap-4' : 'flex-col gap-5'}`}>
                    {/* Specs Grid (2x2 or row based on layout) */}
                    <div className="grid gap-2 w-full grid-cols-2">
                        {/* Mileage Spec */}
                        <div className="bg-quaternary-50 border border-quaternary-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            <IconRoad className="w-4 h-4 text-primary-600" />
                            <span className="text-xs font-semibold text-quaternary-700">{kmFormatted}</span>
                        </div>

                        {/* Transmission Spec */}
                        <div className="bg-quaternary-50 border border-quaternary-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            {/* Conditional Icon: Automatic vs Manual */}
                            {vehicle.transmission === 'Automático' ? (
                                <IconAutomaticGearboxFilled className="w-4 h-4 text-primary-600" />
                            ) : (
                                <IconManualGearboxFilled className="w-4 h-4 text-primary-600" />
                            )}
                            <span className="text-xs font-semibold text-quaternary-700">{vehicle.transmission}</span>
                        </div>

                        {/* Doors Spec */}
                        <div className="bg-quaternary-50 border border-quaternary-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            <IconCarDoor className="w-4 h-4 text-primary-600" />
                            <span className="text-xs font-semibold text-quaternary-700">{vehicle.doors} Prts</span>
                        </div>

                        {/* Efficiency Spec (Electric vs Combustion) */}
                        <div className="bg-quaternary-50 border border-quaternary-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            {/* Conditional Render: Electric Range vs Fuel Consumption */}
                            {vehicle.range ? (
                                <>
                                    <IconPlugConnected className="w-4 h-4 text-primary-600" />
                                    <span className="text-xs font-semibold text-quaternary-700">{vehicle.range} km</span>
                                </>
                            ) : (
                                <>
                                    <IconGasStationFilled className="w-4 h-4 text-primary-600" />
                                    <span className="text-xs font-semibold text-quaternary-700">{vehicle.consumption} L/100</span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* View Details CTA Button */}
                    <Link
                        to={`/details/${vehicle.id}`}
                        className={`flex items-center justify-center py-2.5 bg-quaternary-900 hover:bg-secondary text-quaternary text-sm font-semibold rounded-xl transition-colors shrink-0 
                        ${viewType === 'list' ? 'w-full sm:w-auto px-6' : 'w-full'}`}
                    >
                        Ver detalles
                    </Link>

                </div>
            </div>
        </article>
    );
}