/* React & Router */
import { Link } from "react-router-dom";

/* Components & Layouts */
import { FormLogin } from "../components/auth/FormLogin.jsx";

/* Icons, Assets & Constants */
import { IconCar } from "@tabler/icons-react";

/**
 * Login Page Presentational Component
 *
 * This component serves as the purely visual authentication gateway for returning
 * users. It acts as a Headless UI consumer, utilizing a centralized, distraction-free
 * layout to ensure users focus entirely on the credential entry process.
 *
 * All complex authentication logic, Google OAuth state management, API error handling,
 * and routing interactions are delegated entirely to its custom headless hook
 * (`useLoginLogic`), keeping this file strictly declarative.
 *
 * @component
 * @returns {JSX.Element} The rendered login page layout and interactive UI sections.
 */
export const Login = () => {
    // --- 6. Render ---
    return (
        <div className="min-h-screen flex items-center justify-center bg-primary p-0 md:p-4">
            {/* Login Card Container */}
            <div className="min-h-screen md:min-h-fit w-full max-w-md flex flex-col bg-secondary-700 p-6 md:p-10 md:rounded-xl md:shadow-2xl">
                {/* Header Section: Branding & Title */}
                <div className="flex items-center justify-between mb-8">
                    {/* Home Link / Logo */}
                    <Link
                        to="/"
                        className="text-quaternary font-semibold cursor-pointer transition-colors duration-300"
                    >
                        <IconCar className="w-10 h-10"></IconCar>
                    </Link>

                    {/* Page Title */}
                    <h1 className="text-quaternary text-3xl text-center font-bold">Iniciar Sesión</h1>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col justify-center">
                    {/* Primary Login Form Integration */}
                    <FormLogin />

                    {/* Alternative Sign-In Divider */}
                    <div className="relative w-full flex items-center justify-center p-8">
                        {/* Divider Line */}
                        <div className="absolute w-full border-primary border-t-[2px]"></div>

                        {/* Divider Text */}
                        <span className="relative px-3 bg-secondary-700 text-primary text-sm font-medium">
                            O continúa con
                        </span>
                    </div>

                    {/* Footer Section: Link to Register */}
                    <div className="text-center mt-8 space-y-2">
                        <p className="text-quaternary text-sm">
                            ¿No eres miembro de Autos Miari?
                            <Link
                                to="/register"
                                state={{ plan: "GRATUITO" }}
                                className="text-primary-500 font-semibold transition-colors hover:text-primary-600 ml-1"
                            >
                                Regístrate
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
