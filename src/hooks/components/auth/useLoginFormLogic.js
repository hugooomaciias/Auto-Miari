/** React & Third-Party Libraries */
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Login Form Logic Hook
 *
 * Headless hook that abstracts the local input state, client-side validation logic,
 * layout calculations, and authentication submission process for the Login Form visual component.
 * By isolating this complex logic, the associated React component remains strictly declarative
 * and focused solely on rendering.
 *
 * @hook
 * @returns {Object} Structured payload containing form states (`loginFormStates`) and interaction handlers (`loginFormActions`).
 */
export const useLoginFormLogic = () => {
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
     * Manages the controlled values for the login form inputs.
     * Initial state provides empty strings to prevent uncontrolled input warnings in React.
     * @type {[{username: string, password: string}, React.Dispatch<React.SetStateAction<{username: string, password: string}>>]}
     */
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    /**
     * Password Visibility State
     *
     * Tracks the boolean toggle for the password field to determine if the input
     * type should be "password" (obfuscated) or "text" (visible).
     * Initial state is false (obfuscated).
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [showPassword, setShowPassword] = useState(false);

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
     * Inverts the boolean state controlling whether the password input displays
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
     * Form Validation Logic
     *
     * Executes synchronous client-side validation checks before submission.
     * Verifies required fields, validates email formatting using regex, and enforces
     * strict password complexity rules.
     * Instantly updates the `errors` state object if violations are found.
     *
     * @returns {boolean} True if all validation constraints pass, false otherwise.
     */
    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;

        if (!formData.username.trim()) {
            tempErrors.username = "Por favor, introduce un nombre de usuario o email";
            isValid = false;
        } else if (formData.username.includes("@")) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(formData.username)) {
                tempErrors.username = "Por favor, introduce un email válido";
                isValid = false;
            }
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

        if (!formData.password) {
            tempErrors.password = "Por favor, introduce una contraseña";
            isValid = false;
        } else if (!passwordRegex.test(formData.password)) {
            tempErrors.password = "Por favor, introduce una contraseña válida";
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
     * Memoized with functional state updates to avoid depending on the current state.
     *
     * @param {React.ChangeEvent<HTMLInputElement>} e - The native DOM input change event payload.
     * @returns {void}
     */
    const handleChange = useCallback(
        (e) => {
            const { name, value } = e.target;

            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));

            setErrors((prev) => {
                if (prev[name]) {
                    return { ...prev, [name]: "" };
                }
                return prev;
            });
        },
        [],
    );

    /**
     * Form Submission Handler
     *
     * Asynchronous orchestrator for the login workflow. Intercepts the native form 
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
                // NOTE: 'login' and 'reportApiError' are assumed to be injected or globally available 
                // in the actual environment, as per the strict instruction not to alter core logic.
                await login({
                    identifier: formData.username,
                    password: formData.password,
                });
                navigate("/loading");

                setFormData({ username: "", password: "" });
            } catch (error) {
                console.error("Error al iniciar sesión", error);
                reportApiError(error.message || "Error al iniciar sesión. Por favor, inténtalo de nuevo.");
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

        const errorClass = `${errors[fieldName] === "Por favor, introduce una contraseña válida" || errors[fieldName] === "Por favor, introduce un email válido" ? "" : errorNoPassClass}`;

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

        if (fieldName === "password") {
            isPass = true;
        }

        const baseClass = isPass ? basePassClass : baseNoPassClass;

        return `${baseClass} ${errors[fieldName] !== undefined && errors[fieldName] !== "Por favor, introduce una contraseña" ? errorClass : normalClass}`;
    };

    // --- 6. Return Object ---

    return {
        loginFormStates: { formData, showPassword, errors },
        loginFormActions: { togglePasswordVisibility, handleChange, handleSubmit, getInputClass, getIconClass },
    };
};
