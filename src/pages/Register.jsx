/* React & Router */
import { Link } from "react-router-dom";

/* Components & Layouts */
import { FormRegister } from "../components/auth/FormRegister.jsx";

/* Icons, Assets & Constants */
import { IconCar } from "@tabler/icons-react";

/**
 * Registration Page Presentational Component
 *
 * This component serves as the purely visual registration gateway for new
 * users. It acts as a Headless UI consumer, utilizing a centralized, distraction-free
 * layout to ensure users focus entirely on the account creation process.
 *
 * All complex authentication logic, validation, state management, and API error handling
 * are delegated entirely to its custom headless hooks, keeping this file strictly 
 * declarative and focused on orchestrating the UI layout flow.
 *
 * @component
 * @returns {JSX.Element} The rendered registration page layout and interactive UI sections.
 */
export const Register = () => {
    // --- 6. Render ---
    return (
        <div className="min-h-screen flex items-center justify-center bg-primary p-0 md:p-4">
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
                    <h1 className="text-quaternary text-3xl text-center font-bold">Regístrate</h1>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col justify-center">
                    
                    {/* Primary Registration Form Integration */}
                    <FormRegister />

                    {/* Footer Section: Link to Login */}
                    <div className="text-center mt-8 space-y-2">
                        <p className="text-quaternary text-sm">
                            ¿Ya eres miembro de Tikal?
                            <Link
                                to="/login"
                                state={{ plan: "GRATUITO" }}
                                className="text-primary-500 font-semibold transition-colors hover:text-primary-600 ml-1"
                            >
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
