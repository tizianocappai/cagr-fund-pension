import { StrictMode, useState, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import './index.css';
import { Footer } from './components/Footer.tsx';
import { Nav } from './components/Nav.tsx';

const RendimentoFondo   = lazy(() => import('./pages/RendimentoFondo.tsx'));
const CometaGuide       = lazy(() => import('./pages/CometaGuide.tsx'));
const FpVsTfr           = lazy(() => import('./pages/FpVsTfr.tsx'));
const Missione          = lazy(() => import('./pages/Missione.tsx'));
const CalcoloObiettivo  = lazy(() => import('./pages/CalcoloObiettivo.tsx'));
const RischioRendimento = lazy(() => import('./pages/RischioRendimento.tsx'));
const AnniPersi         = lazy(() => import('./pages/AnniPersi.tsx'));
const PrivacyPolicy     = lazy(() => import('./pages/PrivacyPolicy.tsx'));
const Alternative       = lazy(() => import('./pages/Alternative.tsx'));
import { Analytics } from '@vercel/analytics/react';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { DisclaimerModal } from './components/DisclaimerModal.tsx';
import { CookieBanner } from './components/CookieBanner.tsx';

function App() {
	const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
		try {
			return (
				localStorage.getItem('gennaro_cookie_consent') === 'accepted'
			);
		} catch {
			return false;
		}
	});

	return (
		<BrowserRouter>
			<ErrorBoundary>
				<div className='flex min-h-screen flex-col'>
					<DisclaimerModal />
					<Nav />
					<main className='flex-1'>
						<Suspense fallback={null}>
						<Routes>
							<Route path='/' element={<Missione />} />
							<Route
								path='/rendimento-fondo'
								element={<RendimentoFondo />}
							/>
							<Route
								path='/cometa-guide'
								element={<CometaGuide />}
							/>
							<Route path='/fp-vs-tfr' element={<FpVsTfr />} />
							<Route path='/anni-persi' element={<AnniPersi />} />
							<Route
								path='/obiettivo'
								element={<CalcoloObiettivo />}
							/>
							<Route
								path='/rischio-rendimento'
								element={<RischioRendimento />}
							/>
							<Route
								path='/alternative'
								element={<Alternative />}
							/>
							<Route
								path='/privacy'
								element={<PrivacyPolicy />}
							/>
							<Route
								path='*'
								element={<Navigate to='/' replace />}
							/>
						</Routes>
						</Suspense>
					</main>
					<Footer />
				</div>
				<CookieBanner onConsent={setAnalyticsEnabled} />
				{analyticsEnabled && <Analytics />}
			</ErrorBoundary>
		</BrowserRouter>
	);
}

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
