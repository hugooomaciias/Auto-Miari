/** React & Third-Party Libraries */
import { Link } from "react-router-dom";

/** Contexts, Hooks & Services */
import { useRegisterFormLogic } from "../../hooks/components/auth/useRegisterFormLogic.js";

/** Icons */
import { IconUser, IconMail, IconEyeClosed, IconEye, IconInfoCircleFilled } from "@tabler/icons-react";

/**
 * Register Form Presentational Component
 *
 * This component acts strictly as a visual Headless UI consumer for the authentication section.
 * Its sole responsibility is to render the registration form layout, bind user inputs, and 
 * conditionally display validation feedback. All complex business logic, state management, 
 * and API interactions are entirely delegated to its custom headless hook (`useRegisterFormLogic`).
 *
 * @component
 * @returns {JSX.Element} The interactive registration form element.
 */
export const FormRegister = () => {
    // --- 1. Logic Hook Extraction ---

    /**
     * Headless Hook Destructuring
     *
     * Injects the localized UI states (form values, visibility toggles, validation errors)
     * and the stable interaction handlers (input changes, form submission, dynamic styling functions)
     * directly from the logic layer into this visual layer.
     */
    const { registerFormStates, registerFormActions } = useRegisterFormLogic();

    const { formData, showPassword, showConfirmPassword, errors } = registerFormStates;
    const {
        togglePasswordVisibility,
        toggleConfirmPasswordVisibility,
        handleChange,
        handleSubmit,
        getInputClass,
        getIconClass,
    } = registerFormActions;

    // --- 2. Render ---
    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-6" noValidate>
            {/* Username Input Container */}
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

            {/* Email Input Section */}
            <div className="relative w-full">
                <input
                    type="text"
                    id="email"
                    name="email"
                    placeholder=" "
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={getInputClass("email")}
                />

                <label htmlFor="email" className="input-label input-textarea-label-primary">
                    Email
                </label>

                <div className={getIconClass("email")}>
                    <IconMail className="h-5 w-5" />
                </div>

                {/* Conditional Render: Email Error Message */}
                {errors.email && (
                    <span className="absolute -bottom-5 left-0 text-tertiary-200 text-xs font-semibold">
                        {errors.email}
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

            {/* Confirm Password Input Section */}
            <div className="relative w-full">
                <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="passwordConf"
                    name="passwordConf"
                    placeholder=" "
                    value={formData.passwordConf}
                    onChange={handleChange}
                    className={getInputClass("passwordConf")}
                />

                <label htmlFor="passwordConf" className="input-label input-textarea-label-primary">
                    Confirma tu contraseña
                </label>

                {/* Confirm Password Visibility Toggle Action Area */}
                <div className={getIconClass("passwordConf")} onClick={toggleConfirmPasswordVisibility}>
                    {/* Conditional Render: Visibility Icon */}
                    {showConfirmPassword ? <IconEye className="h-5 w-5" /> : <IconEyeClosed className="h-5 w-5" />}
                </div>

                {/* Conditional Render: Confirm Password Error Message Container */}
                {errors.passwordConf && (
                    <div className="absolute -bottom-5 left-0 flex items-center gap-1 text-tertiary-200 text-xs font-semibold">
                        <span>{errors.passwordConf}</span>

                        {/* Conditional Render: Confirm Password Complexity Requirements Tooltip */}
                        {errors.passwordConf === "Por favor, introduce una contraseña válida" && (
                            <div className="relative group flex items-center">
                                <IconInfoCircleFilled className="h-4 w-4" />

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

            {/* Primary Submit Button */}
            <button type="submit" className="btn btn-primary md:w-1/2 mt-4">
                <span>Regístrate</span>
            </button>
        </form>
    );
};
