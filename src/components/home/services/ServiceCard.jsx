/** Icons, Assets & Constants */
import { 
    IconCarFilled, 
    IconTagFilled, 
    IconCalendarWeekFilled, 
    IconCreditCardFilled, 
    IconCalculatorFilled, 
    IconShieldCheckFilled 
} from '@tabler/icons-react';

/**
 * Service Card Component
 *
 * A Smart/Container component responsible for rendering individual service offerings.
 * It maps dynamic string keys from the data payload to their respective SVG icon components,
 * orchestrating the data flow to ensure the UI dynamically reflects the correct visual asset.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.service - The service data payload.
 * @param {string} props.service.icon - The string key used to map to the correct Tabler icon.
 * @param {string} props.service.title - The headline title of the service.
 * @param {string} props.service.description - The detailed description of the service.
 * @returns {JSX.Element} The fully constructed service card UI.
 */
export default function ServiceCard({ service }) {
	// --- 5. Render Helpers / Constants ---

    /**
     * Icon Component Map
     *
     * A static mapping object that translates string-based keys from the database/mock data
     * into actual renderable React icon components. Centralized here to prevent
     * inline conditional rendering or massive switch statements within the JSX.
     * @type {Object<string, React.FC>}
     */
    const iconMap = {
        car: IconCarFilled,
        tag: IconTagFilled,
        calendar: IconCalendarWeekFilled,
        creditCard: IconCreditCardFilled,
        calculator: IconCalculatorFilled,
        shieldCheck: IconShieldCheckFilled,
    };

    /**
     * Active Icon Component
     *
     * The dynamically resolved React component for the current service.
     * @type {React.FC}
     */
    const IconComponent = iconMap[service.icon];

    // --- 6. Render ---
    return (
        <div className="reveal group bg-quaternary-50 rounded-2xl p-8 border border-quaternary-100 hover:border-primary-600/20 hover:shadow-md transition-all duration-300">
            {/* Dynamic Icon Container */}
            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300">
                {/* Render Resolved Icon Component */}
                <IconComponent className="w-6 h-6 text-primary-600 group-hover:text-primary-50 transition-colors duration-300" />
            </div>

            {/* Service Text Content */}
            <h3 className="font-bold text-quaternary-900 text-xl mb-3">{service.title}</h3>
            <p className="text-quaternary-500 text-sm leading-relaxed">{service.description}</p>
        </div>
    );
}
