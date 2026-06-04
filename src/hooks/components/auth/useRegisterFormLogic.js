/** React & Third-Party Libraries */
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Register Form Logic Hook
 *
 * Headless hook that abstracts the local input state, strict client-side validation,
 * layout calculations, and authentication submission process for the Registration Form 
 * visual component. By isolating this complex logic, the associated React component 
 * remains strictly declarative and focused solely on rendering.
 *
 * @hook
 * @param {Object} params - The injected dependencies and action handlers.
 * @param {Function} params.clearApiError - Callback to clear the parent's API error state.
 * @param {Function} params.reportApiError - Callback to report caught exceptions to the parent.
 * @param {string} params.plan - The selected tier plan for registration.
 * @param {Function} params.t - The i18next translation function.
 * @returns {Object} Structured payload containing form states (`registerFormStates`) and interaction handlers (`registerFormActions`).
 */
export const useRegisterFormLogic = () => {
    // --- 1. DOM Refs & Layout State ---
    
    /**
     * Navigation Hook
     *
     * Provides programmatic routing capabilities to redirect the user (e.g., to a loading
     * or dashboard screen) immediately after a successful authentication event.
     */
    const navigate = useNavigate();

    // --- 2. Local UI State ---

    /**
     * Form Input State
     *
     * Manages the controlled values for the registration form inputs.
     * Initial state provides empty strings to prevent uncontrolled input warnings in React.
     * @type {[{username: string, email: string, password: string, passwordConf: string}, React.Dispatch<React.SetStateAction<{username: string, email: string, password: string, passwordConf: string}>>]}
     */
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        passwordConf: "",
    });

    /**
     * Password Visibility State
     *
     * Tracks the boolean toggle for the primary password field to determine if the input
     * type should be "password" (obfuscated) or "text" (visible).
     * Initial state is false (obfuscated).
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [showPassword, setShowPassword] = useState(false);

    /**
     * Confirm Password Visibility State
     *
     * Tracks the boolean toggle for the confirmation password field to determine if the input
     * type should be "password" (obfuscated) or "text" (visible).
     * Initial state is false (obfuscated).
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    /**
     * Validation Error State
     *
     * Acts as a dictionary storing localized error messages mapped by input field names.
     * Used by the UI to conditionally render inline error messages and error styling.
     * Initial state is an empty object (no errors).
     * @type {[Object<string, string>, React.Dispatch<React.SetStateAction<Object<string, string>>>]}
     */
    const [errors, setErrors] = useState({});

    // --- 5. Interaction Handlers ---

    /**
     * Password Visibility Toggle Action
     *
     * Inverts the boolean state controlling whether the primary password input displays
     * text or obfuscated dots. 
     * Memoized using useCallback with an empty dependency array to guarantee reference 
     * stability across re-renders, preventing unnecessary child component updates.
     * 
     * @returns {void}
     */
    const togglePasswordVisibility = useCallback(() => {
        setShowPassword((prev) => !prev);
    }, []);

    /**
     * Confirm Password Visibility Toggle Action
     *
     * Inverts the boolean state controlling whether the confirmation password input displays
     * text or obfuscated dots.
     * Memoized using useCallback with an empty dependency array to guarantee reference 
     * stability across re-renders.
     * 
     * @returns {void}
     */
    const toggleConfirmPasswordVisibility = useCallback(() => {
        setShowConfirmPassword((prev) => !prev);
    }, []);

    /**
     * Form Validation Logic
     *
     * Executes synchronous client-side validation checks before submission.
     * Verifies required fields, validates email formatting using regex, enforces
     * strict password complexity rules, and verifies password confirmation matching.
     * Instantly updates the `errors` state object if violations are found.
     *
     * @returns {boolean} True if all validation constraints pass, false otherwise.
     */
    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;

        if (!formData.username.trim()) {
            tempErrors.username = "Por favor, introduce un nombre de usuario";
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            tempErrors.email = "Por favor, introduce un email";
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            tempErrors.email = "Por favor, introduce un email válido";
            isValid = false;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

        if (!formData.password) {
            tempErrors.password = "Por favor, introduce una contraseña";
            isValid = false;
        } else if (!passwordRegex.test(formData.password)) {
            tempErrors.password = "Por favor, introduce una contraseña válida";
            isValid = false;
        }

        if (!formData.passwordConf) {
            tempErrors.passwordConf = "Por favor, introduce una contraseña";
            isValid = false;
        } else if (!passwordRegex.test(formData.passwordConf)) {
            tempErrors.passwordConf = "Por favor, introduce una contraseña válida";
            isValid = false;
        } else if (formData.password !== formData.passwordConf) {
            tempErrors.passwordConf = "Las contraseñas no coinciden";
            isValid = false;
        }

        setErrors(tempErrors);

        return isValid;
    };

    /**
     * Input Change Handler
     *
     * Captures DOM change events from controlled inputs and dynamically updates the
     * corresponding key in the `formData` state object. Concurrently clears any 
     * active validation errors for that specific field to improve perceived responsiveness.
     * 
     * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The native DOM input change event payload.
     * @returns {void}
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    /**
     * Form Submission Handler
     *
     * Asynchronous orchestrator for the registration workflow. Intercepts the native form 
     * submission, runs client-side validation, and if successful, dispatches the 
     * authentication payload to the API. Handles programmatic routing on success 
     * or catches and propagates API errors.
     *
     * @param {React.FormEvent<HTMLFormElement>} e - The native DOM form submission event.
     * @returns {Promise<void>}
     */
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            try {
                await register({
                    username: formData.username,
                    email: formData.email,
                    password: formData.password,
                    plan: plan,
                });
                navigate("/loading");

                setFormData({ username: "", email: "", password: "", passwordConf: "" });
            } catch (error) {
                console.error("Error al registrar", error);
                reportApiError(error.message || "Error al realizar el registro");
            }
        }
    };

    /**
     * Input Style Generator
     *
     * Evaluates the current validation state for a given field and computes the 
     * appropriate dynamic Tailwind CSS utility classes. Centralizes styling logic 
     * to keep the JSX clean.
     *
     * @param {string} fieldName - The object key corresponding to the input field.
     * @returns {string} The concatenated string of CSS classes to apply.
     */
    const getInputClass = (fieldName) => {
        const baseInputClass = "input input-textarea-primary peer";
        const errorNoPassClass = "ring-[3px] ring-tertiary-200";

        const errorClass = `${errors[fieldName] === "Por favor, introduce una contraseña válida" || errors[fieldName] === "Las contraseñas no coinciden" ? "" : errorNoPassClass}`;

        return `${baseInputClass} ${errors[fieldName] ? errorClass : ""}`;
    };

    /**
     * Icon Style Generator
     *
     * Evaluates error states and field types to assign precise dynamic styling to
     * input icons (e.g., color shifts on focus or error).
     *
     * @param {string} fieldName - The object key corresponding to the input field.
     * @returns {string} The concatenated string of CSS classes to apply to the icon wrapper.
     */
    const getIconClass = (fieldName) => {
        const baseNoPassClass = "input-icon";
        const basePassClass = "input-icon cursor-pointer pointer-events-auto";
        const errorClass = "peer-focus:text-tertiary-200 peer-[:not(:placeholder-shown)]:text-tertiary-200";
        const normalClass = "peer-focus:text-primary-500 peer-[:not(:placeholder-shown)]:text-primary-500";

        let isPass = false;
        let blankErrorText = "";

        if (fieldName === "password" || fieldName === "passwordConf") {
            isPass = true;
            blankErrorText = "Por favor, introduce una contraseña";
        } else if (fieldName === "email") {
            blankErrorText = "Por favor, introduce un email";
        } else if (fieldName === "username") {
            blankErrorText = "Por favor, introduce un nombre de usuario";
        }

        const baseClass = isPass ? basePassClass : baseNoPassClass;

        return `${baseClass} ${errors[fieldName] !== undefined && errors[fieldName] !== blankErrorText ? errorClass : normalClass}`;
    };

    // --- 6. Return Object ---

    return {
        registerFormStates: { formData, showPassword, showConfirmPassword, errors },
        registerFormActions: {
            togglePasswordVisibility,
            toggleConfirmPasswordVisibility,
            handleChange,
            handleSubmit,
            getInputClass,
            getIconClass,
        },
    };
};
