/* Components & Layouts */
import { StatCounter } from './StatCounter.jsx';

/* Icons, Assets & Constants */
import { statsData } from '../../../../data/mockData';

/**
 * Statistics Bar Container Component
 *
 * This component acts as a structural container that orchestrates the rendering of
 * animated statistical counters. It retrieves data constants and maps them
 * into interactive `StatCounter` components, providing the structural grid layout
 * and ambient background styling overlays for the hero section.
 *
 * @component
 * @returns {JSX.Element} The rendered statistics bar container and grid.
 */
export default function StatsBar() {
    // --- 6. Render ---
    return (
        <section className="bg-secondary border-b border-secondary/5 relative overflow-hidden">
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 via-transparent to-primary-600/5 pointer-events-none"></div>

            {/* Main Content Constraints */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative">
                {/* Statistics Grid Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Iterative Render: Statistic Counters */}
                    {statsData.map((stat, index) => (
                        <StatCounter key={index} stat={stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}