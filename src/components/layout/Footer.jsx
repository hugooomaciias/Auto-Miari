/** React & Router */
import { Link } from "react-router-dom";

/** Icons, Assets & Constants */
import {
    IconCar,
    IconBrandInstagram,
    IconBrandFacebook,
    IconMapPin,
    IconPhone,
    IconMail,
    IconClock
} from "@tabler/icons-react";

/**
 * Global Footer Container
 *
 * A Smart/Container component responsible for rendering the site-wide footer.
 * It manages all the static and routing navigation links across the platform,
 * integrating contact information and brand identity into a responsive grid layout.
 *
 * @component
 * @returns {JSX.Element} The global footer UI.
 */
export default function Footer() {
    // --- 6. Render ---
    return (
        <footer className="bg-secondary border-t border-secondary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                {/* 4-Column Responsive Content Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Brand & Socials */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        {/* Brand Identity / Home Link */}
                        <Link to="/" className="inline-flex items-center gap-2 mb-5">
                            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                <IconCar className="w-5 h-5 text-quaternary" />
                            </div>
                            <span className="font-extrabold text-xl text-quaternary tracking-tight">Autos Miari</span>
                        </Link>

                        <p className="text-quaternary-400 text-sm leading-relaxed mb-6 max-w-xs">
                            Tu concesionario de confianza desde 2009. Vehículos nuevos y de ocasión con las mejores garantías del mercado.
                        </p>

                        {/* Social Media Links Container */}
                        <div className="flex gap-3">
                            <Link to="#" className="w-10 h-10 bg-quaternary/5 hover:bg-quaternary/10 border border-quaternary/10 rounded-xl flex items-center justify-center transition-colors" aria-label="Instagram">
                                <IconBrandInstagram className="w-5 h-5 text-quaternary-400" />
                            </Link>
                            <Link to="#" className="w-10 h-10 bg-quaternary/5 hover:bg-quaternary/10 border border-quaternary/10 rounded-xl flex items-center justify-center transition-colors" aria-label="Facebook">
                                <IconBrandFacebook className="w-5 h-5 text-quaternary-400" />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Vehicles Navigation Menu */}
                    <div>
                        <h4 className="text-quaternary font-semibold text-sm mb-5 uppercase tracking-wider">Vehículos</h4>
                        <ul className="space-y-3.5">
                            <li><Link to="/comprar" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Comprar</Link></li>
                            <li><Link to="/tasacion" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Tasación gratuita</Link></li>
                            <li><Link to="/financiacion" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Financiación</Link></li>
                            <li><Link to="/nuevos" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Vehículos nuevos</Link></li>
                            <li><Link to="/segundamano" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Segunda mano</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Company Navigation Menu */}
                    <div>
                        <h4 className="text-quaternary font-semibold text-sm mb-5 uppercase tracking-wider">Empresa</h4>
                        <ul className="space-y-3.5">
                            <li><Link to="/sobre-nosotros" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Sobre nosotros</Link></li>
                            <li><Link to="/localizacion" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Localización</Link></li>
                            <li><Link to="/contacto" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Contacto</Link></li>
                            <li><Link to="/trabaja-con-nosotros" className="text-quaternary-400 hover:text-quaternary text-sm transition-colors">Trabaja con nosotros</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Direct Contact Information */}
                    <div>
                        <h4 className="text-quaternary font-semibold text-sm mb-5 uppercase tracking-wider">Contacto</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm">
                                <IconMapPin className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                <span className="text-quaternary-400">Calle Principal 123, 28001 Madrid, España</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <IconPhone className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                <a href="tel:+34912345678" className="text-quaternary-400 hover:text-quaternary transition-colors">+34 912 345 678</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <IconMail className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                <a href="mailto:info@autosmiari.es" className="text-quaternary-400 hover:text-quaternary transition-colors">info@autosmiari.es</a>
                            </li>
                            <li className="flex items-start gap-3 text-sm">
                                <IconClock className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                <div className="text-quaternary-400">
                                    <p>Lun-Vie: 9:00 - 20:00</p>
                                    <p>Sáb: 10:00 - 14:00</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider Line & Legal Credits Block */}
                <div className="border-t border-secondary/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-quaternary-500 text-xs">&copy; 2025 Autos Miari. Todos los derechos reservados.</p>

                    {/* Legal Policies Navigation */}
                    <div className="flex gap-6">
                        <a href="#" className="text-quaternary-500 hover:text-quaternary-300 text-xs transition-colors">Política de privacidad</a>
                        <a href="#" className="text-quaternary-500 hover:text-quaternary-300 text-xs transition-colors">Términos de uso</a>
                        <a href="#" className="text-quaternary-500 hover:text-quaternary-300 text-xs transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
