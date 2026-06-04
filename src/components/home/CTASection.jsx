/** React & Router */
import { Link } from "react-router-dom";

/**
 * Call To Action (CTA) Section Container
 *
 * A Smart/Container component responsible for rendering the primary Call To Action
 * block on the homepage. It orchestrates routing navigation to the catalog and
 * appraisal endpoints, leveraging React Router DOM for seamless single-page transitions.
 *
 * @component
 * @returns {JSX.Element} The visual CTA section with interactive routing links.
 */
export default function CTASection() {
    // --- 6. Render ---

    return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
            {/* Content Container */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Scroll Reveal Animation Wrapper */}
                <div className="reveal">
                    {/* Eyebrow Badge */}
                    <div className="inline-flex text-xs font-medium text-secondary-500 bg-secondary-800/10 border border-secondary-700 px-5 py-2 rounded-full w-max mb-6">
                        Comienza tu viaje
                    </div>

                    {/* Headline */}
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-secondary tracking-tight mb-6">
                        ¿Listo para encontrar tu próximo vehículo?
                    </h2>

                    {/* Description Paragraph */}
                    <p className="text-xl text-secondary-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Únete a más de 1.200 clientes satisfechos. Descubre nuestro catálogo o solicita una tasación gratuita hoy mismo.
                    </p>

                    {/* Call To Action Button Group */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        {/* Routing Link: Buy/Catalog */}
                        <Link to="/comprar" className="w-full sm:w-auto px-8 py-3 bg-primary-600 hover:bg-primary-700 text-quaternary rounded-xl font-bold transition-all shadow-lg shadow-primary-600/25">
                            Ver catálogo
                        </Link>

                        {/* Routing Link: Appraisal Service */}
                        <Link to="/tasacion" className="w-full sm:w-auto px-8 py-3 text-secondary/90 border border-secondary/90 hover:bg-secondary/10 rounded-xl font-bold transition-all">
                            Tasar mi vehículo
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
