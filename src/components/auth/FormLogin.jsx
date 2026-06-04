/* React & Router */
import { Link } from "react-router-dom";

/* Contexts, Hooks & Services */
import { useLoginFormLogic } from "../../hooks/components/auth/useLoginFormLogic.js";

/* Icons, Assets & Constants */
import { IconUser, IconEyeClosed, IconEye, IconInfoCircleFilled } from "@tabler/icons-react";

/**
 * Login Form Presentational Component
 *
 * This component acts as the visual core of the authentication section, functioning
 * strictly as a Headless UI consumer. Its sole responsibility is to render the
 * form layout, bind user inputs, and display dynamic validation feedback.
 *
 * All complex business logic, client-side validation, state management, and API
 * authentication interactions are delegated entirely to its custom headless hook
 * (`useLoginFormLogic`).
 *
 * @component
 * @returns {JSX.Element} The interactive login form element.
 */
export const FormLogin = () => {
    // --- 1. Router & External Hooks ---

    /**
     * Headless Hook Destructuring
     *
     * Injects the strictly typed UI states (form values, visibility toggles, validation errors)
     * and the stable interaction handlers (input changes, form submission, dynamic style computers)
     * from the logic layer into this presentational layer.
     */
    const { loginFormStates, loginFormActions } = useLoginFormLogic();

    const { formData, showPassword, errors } = loginFormStates;
    const { togglePasswordVisibility, handleChange, handleSubmit, getInputClass, getIconClass } = loginFormActions;


    // --- 2. Render ---
    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-6" noValidate>
            {/* Username or Email Input Container */}
            <div className="relative w-full">
                <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder=" "
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className={getInputClass("username")}
                />

                <label htmlFor="username" className="input-label input-textarea-label-primary">
                    Nombre de usuario
                </label>

                <div className={getIconClass("username")}>
                    <IconUser className="h-5 w-5" />
                </div>

                {/* Conditional Render: Username Error Message */}
                {errors.username && (
                    <span className="absolute -bottom-5 left-0 text-tertiary-200 text-xs font-semibold">
                        {errors.username}
                    </span>
                )}
            </div>

            {/* Password Input Container */}
            <div className="relative w-full">
                <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder=" "
                    value={formData.password}
                    onChange={handleChange}
                    className={getInputClass("password")}
                />

                <label htmlFor="password" className="input-label input-textarea-label-primary">
                    Contraseña
                </label>

                {/* Password Visibility Toggle Action Area */}
                <div className={getIconClass("password")} onClick={togglePasswordVisibility}>
                    {/* Conditional Render: Visibility Icon */}
                    {showPassword ? <IconEye className="h-5 w-5" /> : <IconEyeClosed className="h-5 w-5" />}
                </div>

                {/* Conditional Render: Password Error Message Container */}
                {errors.password && (
                    <div className="absolute -bottom-5 left-0 flex items-center gap-1 text-tertiary-200 text-xs font-semibold">
                        <span>{errors.password}</span>

                        {/* Conditional Render: Password Complexity Requirements Tooltip */}
                        {errors.password === "Por favor, introduce una contraseña válida" && (
                            <div className="relative group flex items-center">
                                <IconInfoCircleFilled className="h-4 w-4 cursor-pointer" />

                                {/* Tooltip Content */}
                                <div className="absolute left-6 z-40 w-52 bg-tertiary-200 text-primary p-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
                                    <p className="font-bold text-primary mb-1">Requisitos</p>

                                    <ul className="list-disc list-inside space-y-1 text-[10px]">
                                        <li>Mínimo 8 caracteres</li>
                                        <li>Una mayúscula (A-Z)</li>
                                        <li>Una minúscula (a-z)</li>
                                        <li>Un número (0-9)</li>
                                        <li>Un carácter especial (!@#$%&)</li>
                                    </ul>
                                    <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-tertiary-200 transform rotate-45"></div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Forgot Password Link Container */}
            <div className={`w-full flex justify-end text-quaternary text-xs font-semibold ${errors["password"] === "Por favor, introduce una contraseña válida" ? "" : "-mt-2"}`}>
                ¿Olvidaste tu contraseña?
            </div>

            {/* Primary Submit Button */}
            <button type="submit" className="btn btn-primary md:w-1/2 mt-4">
                <span>Iniciar Sesión</span>
            </button>
        </form>
    );
};
