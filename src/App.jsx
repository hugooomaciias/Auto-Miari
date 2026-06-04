import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Buy } from './pages/Buy';
import { Details } from './pages/Details';
import Tasacion from './pages/Tasacion';
import { ScrollToTop } from './components/common/ScrollTop.jsx';

function App() {
	return (
		<Router>
			<ScrollToTop />
			<Routes>
				<Route path="login" element={<Login />} />
				<Route path="register" element={<Register />} />

				<Route path="/" element={<MainLayout />}>
					<Route index element={<Home />} />
					<Route path="comprar" element={<Buy />} />
					<Route path="/details/:id" element={<Details />} />
					<Route path="tasacion" element={<Tasacion />} />
				</Route>
			</Routes>
		</Router>
	);
}

export default App;
