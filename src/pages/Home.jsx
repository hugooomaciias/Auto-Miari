import { useEffect } from 'react';
import { Hero } from '../components/home/hero/Hero.jsx';
import StatsBar from '../components/home/hero/stats/StatsBar.jsx';
import FeaturedVehicles from '../components/home/featuredVehicles/FeaturedVehicles.jsx';
import ServicesGrid from '../components/home/services/ServicesGrid.jsx';
import CTASection from '../components/home/CTASection.jsx';

export const Home = () => {
	useEffect(() => {
		// Simple intersection observer to handle 'reveal' animations
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
					}
				});
			},
			{ threshold: 0.1 }
		);

		const revealElements = document.querySelectorAll('.reveal');
		revealElements.forEach(el => observer.observe(el));

		return () => {
			revealElements.forEach(el => observer.unobserve(el));
		};
	}, []);

	return (
		<div>
			<Hero />
			<StatsBar />
			<FeaturedVehicles />
			<ServicesGrid />
			<CTASection />
		</div>
	);
}
