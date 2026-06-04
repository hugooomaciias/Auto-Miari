/** React & Third-Party Libraries */
import { Link } from "react-router-dom";

/** Contexts, Hooks & Services */
import { useFeaturedVehiclesLogic } from '../../../hooks/components/home/featuredVehicles/useFeaturedVehiclesLogic.js';

/** Components & Layouts */
import VehicleCard from '../../common/VehicleCard';

/** Icons */
import { IconArrowRight, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

/** Assets, Utils & Constants */
import { vehicles } from '../../../data/mockData';

/**
 * Featured Vehicles Presentational Component
 *
 * This component acts strictly as a visual Headless UI consumer for the Featured Vehicles
 * section. Its sole responsibility is to render the carousel layout, mapping the vehicle
 * cards, and providing the visual pagination controls.
 *
 * All complex DOM logic, scroll state tracking, boundary evaluations, and resize listeners
 * are entirely delegated to its custom headless hook (`useFeaturedVehiclesLogic`).
 *
 * @component
 * @returns {JSX.Element} The interactive featured vehicles carousel layout.
 */
export default function FeaturedVehicles() {
    // --- 1. Logic Hook Extraction ---

    /**
     * Headless Hook Destructuring
     *
     * Injects the localized UI states (scroll boundaries, dynamic dot limits, active index)
     * and the stable interaction handlers (scroll boundary evaluator, programmatic scrolling)
     * directly from the logic layer into this declarative visual layer.
     */
    const { carouselRef, featuredVehiclesStates, featuredVehiclesActions } = useFeaturedVehiclesLogic(vehicles.filter(vehicle => vehicle.featured));

    const { canScrollLeft, canScrollRight, maxDots, activeIndex } = featuredVehiclesStates;
    const { checkScroll, scrollCarousel, scrollToDot } = featuredVehiclesActions;

    // --- 2. Render ---
    return (
        <section id="featured" className="py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header & View All Link */}
                <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
                    <div>
                        <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Selección especial</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary tracking-tight">Vehículos destacados</h2>
                    </div>

                    <Link to="/comprar" className="group inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold text-sm transition-all">
                        Ver todo el catálogo
                        <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 mt-1" />
                    </Link>
                </div>

                {/* Interactive Carousel Container */}
                <div className="relative">
                    {/* Vehicle Cards Scroll Area */}
                    <div
                        ref={carouselRef}
                        onScroll={checkScroll}
                        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
                    >
                        {/* Iterative Render: Vehicle Cards */}
                        {vehicles
                            .filter(vehicle => vehicle.featured)
                            .map(vehicle => (
                                <div
                                    key={vehicle.id}
                                    className="snap-start shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.3333%-16px)]"
                                >
                                    <VehicleCard vehicle={vehicle} className="h-full" />
                                </div>
                            ))
                        }
                    </div>

                    {/* Conditional Action: Previous Arrow Button */}
                    <button
                        onClick={() => scrollCarousel(-1)}
                        className={`hidden md:flex absolute -left-6 top-[40%] -translate-y-1/2 w-12 h-12 bg-quaternary rounded-full shadow-md items-center justify-center hover:shadow-lg transition-all z-10 border border-secondary/10 text-primary-600
                            ${canScrollLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                        aria-label="Anterior"
                    >
                        <IconChevronLeft className="w-6 h-6 ml-[-2px]" />
                    </button>

                    {/* Conditional Action: Next Arrow Button */}
                    <button
                        onClick={() => scrollCarousel(1)}
                        className={`hidden md:flex absolute -right-6 top-[40%] -translate-y-1/2 w-12 h-12 bg-quaternary rounded-full shadow-md items-center justify-center hover:shadow-lg transition-all z-10 border border-secondary/10 text-primary-600
                            ${canScrollRight ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                        aria-label="Siguiente"
                    >
                        <IconChevronRight className="w-6 h-6 mr-[-2px]" />
                    </button>

                    {/* Dynamic Pagination Indicators */}
                    <div className="flex justify-center items-center gap-2 mt-2">
                        {/* Iterative Render: Pagination Dots */}
                        {Array.from({ length: maxDots }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToDot(index)}
                                aria-label={`Ir a la página ${index + 1}`}
                                className={`transition-all duration-300 ease-out rounded-full ${
                                    activeIndex === index
                                        ? 'w-8 h-2.5 bg-primary-600 shadow-md'
                                        : 'w-2.5 h-2.5 bg-primary-600/20 hover:bg-primary-600/50'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
