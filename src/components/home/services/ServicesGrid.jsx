/** Components & Layouts */
import ServiceCard from './ServiceCard';

/** Icons, Assets & Constants */
import { servicesData } from '../../../data/mockData';

/**
 * Services Grid Container Component
 *
 * A Smart/Container component responsible for rendering the core services offered by Autos Miari.
 * While it currently maps over a static data payload, it is structurally architected to
 * seamlessly integrate asynchronous API fetching or context subscriptions for dynamic
 * service availability in the future.
 *
 * @component
 * @returns {JSX.Element} The mapped grid of service cards.
 */
export default function ServicesGrid() {
    // --- 6. Render ---
    return (
        <section id="services" className="py-20 lg:py-28 bg-quaternary border-t border-quaternary-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header & Subtitle */}
                <div className="reveal text-center max-w-2xl mx-auto mb-16">
                    <span className="inline-block text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Por qué elegirnos</span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary tracking-tight mb-4">Nuestros servicios</h2>
                    <p className="text-quaternary-500 text-lg leading-relaxed">Todo lo que necesitas para comprar o vender tu vehículo, en un solo lugar.</p>
                </div>

                {/* Responsive Grid Layout for Service Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Iterative Render: Mapping Service Data to Cards */}
                    {servicesData.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
