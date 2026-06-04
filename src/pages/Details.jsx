import { useState, useEffect } from 'react';
// 1. Importamos useParams y Link de React Router
import { useParams, Link } from 'react-router-dom';
// 2. Importamos los vehículos desde tu base de datos de pruebas
import { vehicles } from '../data/mockData.js';
import { IconChevronRight, IconHeart, IconShare, IconBrandSpeedtest, IconAutomaticGearboxFilled, IconManualGearboxFilled, IconGasStationFilled, IconPlugConnected, IconRoad, IconBadgeFilled, IconCar, IconCategoryFilled, IconPalette, IconCalendarEventFilled, IconCarDoor, IconCircleCheck, IconMessageCircle, IconPhone, IconShieldCheckFilled } from "@tabler/icons-react";

import { SingleRangeSlider } from '../components/details/SingleRangeSlider.jsx';

export const Details = () => {
    const { id } = useParams();

    // 4. Buscamos el vehículo en la "base de datos"
    // Comparamos convirtiendo a String por si el id en tu mock es número o texto
    const vehicle = vehicles.find(v => String(v.id) === String(id));

    if (!vehicle) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-quaternary text-secondary">
                <h2 className="text-3xl font-bold mb-4">Vehículo no encontrado</h2>
                <p className="text-quaternary-500 mb-6">El vehículo que buscas no existe o ha sido vendido.</p>
                <Link to="/comprar" className="bg-primary-600 text-white px-6 py-3 rounded-xl">Volver al catálogo</Link>
            </div>
        );
    }

    const slides = [
        "https://picsum.photos/seed/car1/1200/600",
        "https://picsum.photos/seed/car2/1200/600",
        "https://picsum.photos/seed/car3/1200/600"
    ];

    // ==========================================
    // 1. LOGICA DEL CARRUSEL (Traducida a React)
    // ==========================================
    /**
     * User Favorite State
     *
     * Holds a boolean flag indicating whether the user has toggled this specific vehicle
     * as a "favorite". Initial state is false. Determines the active styling of the heart icon.
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [isFavorite, setIsFavorite] = useState(false);

    const [currentSlide, setCurrentSlide] = useState(0);

    // En React, los timers (setInterval) VAN SIEMPRE dentro de un useEffect
    useEffect(() => {
        const autoSlide = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        // ¡CRUCIAL! La función de retorno limpia el intervalo si el usuario cambia de página,
        // evitando fugas de memoria o que el carrusel vaya a tirones.
        return () => clearInterval(autoSlide);
    }, [slides.length, currentSlide]); // Se reinicia el timer cada vez que cambia el slide (igual que tu clearInterval viejo)

    const nextSlide = () => setCurrentSlide((currentSlide + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length);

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

    // ==========================================
    // 2. LÓGICA DE LA CALCULADORA FINANCIERA
    // ==========================================
    const price = vehicle?.price || 115000;
    const term = 48; // Meses fijados por tu script anterior
    const interestRate = 0.065; // 6.5% de interés fijo

    const initialDownPayment = Math.round((price * 0.20) / 500) * 500;
    const [downPayment, setDownPayment] = useState(initialDownPayment);

    // REGLA DE ORO EN REACT: No guardes en estados cosas que se puedan calcular al vuelo.
    // En cada render, React calcula estas matemáticas en microsegundos de forma automática.
    const principal = price - downPayment;
    const monthlyInterest = interestRate / 12;
    let monthlyPayment = 0;

    if (principal > 0) {
        monthlyPayment = principal * (monthlyInterest * Math.pow(1 + monthlyInterest, term)) / (Math.pow(1 + monthlyInterest, term) - 1);
    }

    // Formateador de dinero estándar es-ES (15.000 €)
    const formatMoney = (num) => new Intl.NumberFormat('es-ES').format(Math.round(num));

    const technicalSpecs = [
        {
            id: 'power',
            icon: IconBrandSpeedtest,
            value: `${vehicle.power} CV`,
            label: 'Potencia'
        },
        {
            id: 'transmission',
            icon: vehicle.transmission.toLowerCase() === 'automático' ? IconAutomaticGearboxFilled : IconManualGearboxFilled,
            value: vehicle.transmission,
            label: 'Transmisión'
        },
        {
            id: 'fuel',
            icon: vehicle.fuelType.toLowerCase() === 'eléctrico' ? IconPlugConnected : IconGasStationFilled,
            value: vehicle.fuelType,
            label: 'Combustible'
        },
        {
            id: 'mileage',
            icon: IconRoad,
            value: vehicle.mileage === 0 ? '0 km' : `${new Intl.NumberFormat('es-ES').format(vehicle.mileage)} km`,
            label: 'Kilometraje'
        }
    ];

    // 2. Array de Características (Lista detallada)
    const characteristics = [
        // --- FILA 1: Identidad (Qué coche es) ---
        { id: 'brand', icon: IconBadgeFilled, label: 'Marca', value: vehicle.brand },
        { id: 'model', icon: IconCar, label: 'Modelo', value: vehicle.model },

        // --- FILA 2: Formato y Tiempo (Qué forma tiene y de cuándo es) ---
        { id: 'type', icon: IconCategoryFilled, label: 'Tipo de vehículo', value: vehicle.type },
        { id: 'year', icon: IconCalendarEventFilled, label: 'Año', value: vehicle.year },

        // --- FILA 3: Físico (Exterior y Estructura) ---
        {
            id: 'color',
            icon: IconPalette,
            label: 'Color Exterior',
            value: (
                <span className="flex items-center gap-2">
                    <span
                        className="w-3 h-3 rounded-full border border-quaternary-300 shadow-sm"
                        style={{ backgroundColor: vehicle.color.toLowerCase() }}
                    ></span>
                    {vehicle.colorName}
                </span>
            )
        },
        { id: 'doors', icon: IconCarDoor, label: 'Puertas', value: vehicle.doors },

        // --- FILA 4: Uso diario y Tranquilidad (El bolsillo y la seguridad) ---
        vehicle.range
            ? { id: 'efficiency', icon: IconPlugConnected, label: 'Autonomía', value: `${vehicle.range} km` }
            : { id: 'efficiency', icon: IconGasStationFilled, label: 'Consumo', value: `${vehicle.consumption} L/100km` },
            
        // 🌟 LA NUEVA CARACTERÍSTICA (Puedes sustituir '24 meses' por vehicle.warranty si lo añades al mock)
        { id: 'warranty', icon: IconShieldCheckFilled, label: 'Garantía', value: vehicle.warranty || '12 meses' }
    ];

    const equipmentList = [
        "Sport Chrono Package",
        "Asientos Deportivos 18 vías",
        "Techo Panorámico",
        "Porsche Communication Manage",
        "Faros Matrix LED",
        "Escape Deportivo Sport",
        "Suspensión Neumática PASM",
        "Llantas 20/21 pulgadas RS Spyder"
    ];

    return (
        <div>
            <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Breadcrumb Navigation */}
                <div className="mb-6 flex items-center justify-between gap-2 text-sm text-quaternary-500 font-medium">
                    <div className="flex items-center gap-2">
                        <a href="/" className="hover:text-primary-600 transition">Inicio</a>
                        <IconChevronRight className="w-3 h-3" />
                        <a href="/comprar" className="hover:text-primary-600 transition">Comprar</a>
                        <IconChevronRight className="w-3 h-3" />
                        <span className="text-quaternary-900 font-semibold">{vehicle.brand} {vehicle.model}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            className={`fav-btn transition ${isFavorite ? 'active' : ''}`}
                            onClick={toggleFavorite}
                            aria-label="Añadir a favoritos"
                        >
                            <IconHeart className={`w-5 h-5 ${isFavorite ? 'text-primary-600 fill-primary-600' : 'text-quaternary-400'}`} />
                        </button>

                        <IconShare className="w-5 h-5 text-quaternary-400 cursor-pointer" />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-7 xl:col-span-8">
                        <section className="relative h-[60vh] lg:h-[75vh] overflow-hidden bg-base-50 rounded-2xl group">
                            <div id="carouselContainer" className="relative w-full h-full">
                                {/* 1. Mapeo dinámico de imágenes */}
                                {slides.map((imgUrl, index) => (
                                    <img
                                        key={index}
                                        src={imgUrl}
                                        alt={`${vehicle.brand} ${vehicle.model} - Vista ${index + 1}`}
                                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                                            index === currentSlide 
                                                ? 'opacity-100 scale-100 z-10' 
                                                : 'opacity-0 scale-105 z-0'
                                        }`}
                                    />
                                ))}
                            </div>

                            {/* Gradiente inferior para oscurecer la zona de los botones */}
                            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-quaternary-900/80 to-transparent pointer-events-none z-10"></div>

                            {/* 2. Mapeo dinámico de los controles (puntitos) */}
                            <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2 z-20">
                                {slides.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            index === currentSlide 
                                                ? 'w-8 bg-white' 
                                                : 'w-4 bg-white/40 hover:bg-white/70'
                                        }`}
                                        aria-label={`Ir a la imagen ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </section>

                        <section className="p-4 sm:p-0 mt-8">
                            <h2 className="text-xl font-bold tracking-tight mb-4">Especificaciones Técnicas</h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {technicalSpecs.map((spec) => (
                                    <div key={spec.id} className="bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 p-4 flex flex-col items-center justify-center text-center group">
                                        <spec.icon className="w-6 h-6 text-primary-600 mb-2 transition-transform" />
                                        <p className="text-lg font-bold text-secondary-700 truncate px-2 w-full">{spec.value}</p>
                                        <p className="text-xs text-quaternary-400 mt-1">{spec.label}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="px-4 sm:px-0 mt-8">
                            <h2 className="text-xl font-bold tracking-tight mb-4">Características</h2>
                            <div className="bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                                {characteristics.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between border-b border-quaternary-200 pb-2">
                                        <span className="text-quaternary-500 text-sm flex items-center gap-2">
                                            <item.icon className={`w-4 h-4 text-primary-600 ${item.hideIcon ? 'opacity-0' : ''}`} />
                                            {item.label}
                                        </span>

                                        <span className="font-semibold text-secondary-900 text-sm">
                                            {item.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="px-4 sm:px-0 mt-8">
                            <h2 className="text-xl font-bold tracking-tight mb-4">Equipamiento Destacado</h2>

                            <div className="bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                                {equipmentList.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <IconCircleCheck className="w-5 h-5 text-primary-600 shrink-0" />
                                        <span className="text-secondary-700 text-sm font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <aside className="hidden lg:block lg:col-span-5 xl:col-span-4">
                        <div className="sticky top-24 space-y-6">
                            <div className="flex items-center justify-between bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md p-6">
                                <div className="flex items-center gap-4">
                                    <div className="relative shrink-0">
                                        <img
                                            src="/src/assets/HM.jpg"
                                            className="w-12 h-12 rounded-full object-cover border-2 border-secondary-600"
                                            alt="Asesor"
                                        />

                                        <div className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 bg-emerald-500 rounded-full border border-emerald-900"></div>
                                    </div>

                                    <div>
                                        <p className="font-semibold text-sm text-secondary-700">Hugo Macias</p>
                                        <p className="text-xs text-quaternary-400">Asesor Premium</p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button className="text-quaternary-400 hover:text-quaternary-700 transition-colors duration-200">
                                        <IconMessageCircle className="w-5 h-5" />
                                    </button>
                                    <button className="text-quaternary-400 hover:text-quaternary-700 transition-colors duration-200">
                                        <IconPhone className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md p-6">
                                <div className="mb-6 flex items-start justify-between">
                                    <div>
                                        <p className="uppercase text-sm text-primary-600 font-semibold">{vehicle.brand}</p>
                                        <p className="text-3xl font-extrabold tracking-tight text-secondary-700">{vehicle.model}</p>
                                    </div>

                                    <div className="text-xs font-medium text-emerald-600 bg-emerald-900/10 border border-emerald-700 px-4 py-1.5 rounded-full w-max">
                                        Disponible
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <p className="text-sm text-quaternary-400">Precio de venta</p>
                                    <p className="text-3xl font-extrabold tracking-tight text-secondary-700 mt-1">{formatMoney(price)} €</p>
                                    <p className="text-xs text-quaternary-400 mt-1">IVA incluido. Financiación disponible.</p>
                                </div>

                                <button className="btn-primary w-full py-4">
                                    Reservar este vehículo
                                </button>
                            </div>

                            <div className="bg-quaternary-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md p-6 space-y-4">
                                <h3 className="text-xl font-bold tracking-tight mb-4">Simulador de Financiación</h3>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-end mb-6">
                                        <div>
                                            <p className="text-xs text-secondary-900 font-medium uppercase tracking-wider mb-1">Cuota estimada</p>
                                            <p className="text-4xl font-extrabold tracking-tight text-primary-600">
                                                {/* AQUÍ INYECTAMOS EL CÁLCULO MENSUAL */}
                                                <span>{formatMoney(monthlyPayment)} €</span>
                                                <span className="text-lg font-normal text-quaternary-400">/mes</span>
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            {/* (Opcional) Si 'term' y 'interestRate' son variables, también puedes ponerlas aquí */}
                                            <p className="text-xs text-quaternary-400">Plazo: {term} meses</p>
                                            <p className="text-xs text-quaternary-400">TAE: {interestRate * 100}%</p>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="flex justify-between text-sm text-secondary-900">
                                            <label htmlFor="downPayment" className="font-medium">Entrada inicial</label>
                                            {/* AQUÍ INYECTAMOS EL ESTADO DE LA ENTRADA */}
                                            <span className="font-bold text-primary-600">
                                                {formatMoney(downPayment)} €
                                            </span>
                                        </div>

                                        <SingleRangeSlider
                                            min={0}
                                            max={Math.ceil(price * 0.8 / 500) * 500}
                                            step={500}
                                            currentValue={downPayment}
                                            onChange={(val) => setDownPayment(val)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-white/10 p-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    <div>
                        <p className="text-xs text-slate-400">Precio</p>
                        <p className="text-xl font-extrabold text-white tracking-tight">$115,000</p>
                    </div>
                    <button className="bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-8 rounded-2xl shadow-lg shadow-accent-glow transition-all active:scale-95 pulse-cta">
                        Reservar
                    </button>
                </div>
            </div>
        </div>
    );
};