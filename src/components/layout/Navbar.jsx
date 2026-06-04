import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { IconCar, IconMenu2, IconX } from "@tabler/icons-react";

export default function Navbar() {
	const navigate = useNavigate();
	const { pathname } = useLocation();

	const [scrolled, setScrolled] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const handleLoginClick = () => {
		navigate("/login");
	};

	const handleRegisterClick = () => {
		navigate("/register");
	};

	const isHomePage = pathname === '/';
    const isSolid = !isHomePage || scrolled;

	return (
		<>
			<header
				className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ease-in-out
					${isSolid
						? 'bg-secondary-900/95 backdrop-blur-md shadow-sm'
						: 'bg-transparent border-transparent'
					}`}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex items-center justify-between h-18 py-4">
						{/* Logo */}
						<Link
							to="/"
							className="font-extrabold text-xl tracking-tight flex items-center gap-2 transition-colors text-quaternary"
						>
							<div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
								<IconCar className="w-4 h-4 text-quaternary" />
							</div>
							Autos Miari
						</Link>

						{/* Desktop Nav */}
						<nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
							<Link to="/comprar" className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-quaternary/80 hover:text-quaternary">Comprar</Link>
							<Link to="/tasacion" className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-quaternary/80 hover:text-quaternary">Tasa tu vehículo</Link>
							<Link to="/localizacion" className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-quaternary/80 hover:text-quaternary">Localización</Link>
							<Link to="/contacto" className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-quaternary/80 hover:text-quaternary">Contacto</Link>
						</nav>

						{/* Desktop Auth Buttons */}
						<div className="hidden lg:flex items-center gap-3">
							<button
								onClick={handleLoginClick}
								className="btn-secondary text-quaternary/90 border-quaternary/90 hover:bg-quaternary/10">
								Iniciar sesión
							</button>
							<button onClick={handleRegisterClick} className="btn-primary">
								Regístrate
							</button>
						</div>

						{/* Mobile Hamburger */}
						<button
							onClick={() => setMobileMenuOpen(true)}
							className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-xl transition ${scrolled ? 'text-quaternary-700' : 'text-quaternary'
								}`}
							aria-label="Abrir menú"
						>
							<IconMenu2 className="w-5 h-5" />
						</button>
					</div>
				</div>
			</header>

			{/* Mobile Menu */}
			<div className={`fixed inset-0 z-50 transition-opacity ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
				<div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
				<nav
					className={`absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-quaternary shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
						}`}
				>
					<div className="p-6 flex items-center justify-between border-b border-secondary-100">
						<span className="font-extrabold text-xl text-secondary tracking-tight">Autos Miari</span>
						<button
							onClick={() => setMobileMenuOpen(false)}
							className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-quaternary-100 transition"
							aria-label="Cerrar menú"
						>
							<IconX className="w-5 h-5 text-quaternary-500" />
						</button>
					</div>

					<div className="flex-1 overflow-y-auto p-4">
						<div className="space-y-1">
							<Link to="/comprar" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-700 hover:bg-quaternary-50 rounded-xl font-medium transition">Comprar</Link>
							<Link to="/tasacion" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-700 hover:bg-quaternary-50 rounded-xl font-medium transition">Tasa tu vehículo</Link>
							<Link to="/localizacion" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-700 hover:bg-quaternary-50 rounded-xl font-medium transition">Localización</Link>
							<Link to="/contacto" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-700 hover:bg-quaternary-50 rounded-xl font-medium transition">Contacto</Link>
						</div>
						<div className="border-t border-secondary-100 my-4"></div>
						<div className="space-y-1">
							<Link to="/modificar-stock" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-500 hover:bg-quaternary-50 rounded-xl font-medium transition text-sm">Modificar stock</Link>
							<Link to="/reservas" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-quaternary-500 hover:bg-quaternary-50 rounded-xl font-medium transition text-sm">Reservas</Link>
						</div>
					</div>

					<div className="p-6 border-t border-quaternary-100 space-y-3">
						<button className="w-full px-4 py-3 border border-quaternary-200 rounded-xl text-quaternary-700 font-semibold hover:bg-quaternary-50 transition text-sm">Iniciar sesión</button>
						<button className="w-full px-4 py-3 bg-primary-600 hover:bg-primary-700 text-quaternary rounded-xl font-semibold transition text-sm">Regístrate</button>
					</div>
				</nav>
			</div>
		</>
	);
}
