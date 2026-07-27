import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { Preloader, Lightbox } from './components/Shared';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import DonatePage from './pages/DonatePage';
import EventsPage from './pages/EventsPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import FAQPage from './pages/FAQPage';
import TermsPage from './pages/TermsPage';
import { PrivacyPolicyPage, RefundPolicyPage, ShippingPolicyPage } from './pages/Policies';
import InvolvedPage from './pages/InvolvedPage';
import VolunteersPage from './pages/VolunteersPage';
import LegalPage from './pages/LegalPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import EventDetailsPage from './pages/EventDetailsPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import CoverPage from './pages/CoverPage';

const AppContent = () => {
    const [loading, setLoading] = useState(true);
    const [lightboxImage, setLightboxImage] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [location]);

    const handleNavigate = (path, data = {}) => {
        if (data.serviceId) return navigate(`/service/${data.serviceId}`);
        if (data.eventId) return navigate(`/event/${data.eventId}`);

        // FIX: avoid double slash issue
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        navigate(cleanPath);
    };

    const currentPage = location.pathname.split('/')[1] || 'home';

    return (
        <div className="min-h-screen overflow-x-hidden font-outfit">

            <Preloader loading={loading} />
            <Lightbox src={lightboxImage} onClose={() => setLightboxImage(null)} />

            {location.pathname !== '/' && (
                <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
            )}

            <main>
                <Routes>
                    <Route path="/" element={<CoverPage />} />
                    <Route path="/home" element={<HomePage onNavigate={handleNavigate} />} />

                    <Route path="/about" element={<AboutPage onNavigate={handleNavigate} />} />
                    <Route path="/involved" element={<InvolvedPage onNavigate={handleNavigate} />} />

                    <Route path="/programs" element={<ProgramsPage onNavigate={handleNavigate} />} />
                    <Route path="/donate" element={<DonatePage />} />
                    <Route path="/events" element={<EventsPage onNavigate={handleNavigate} />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/gallery" element={<GalleryPage onImageClick={setLightboxImage} />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/privacy" element={<PrivacyPolicyPage />} />
                    <Route path="/refund" element={<RefundPolicyPage />} />
                    <Route path="/shipping" element={<ShippingPolicyPage />} />

                    <Route path="/admin" element={<AdminLogin />} />
                    <Route path="/admin/login" element={<AdminLogin />} />

                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                    <Route path="/service/:serviceId" element={<ServiceDetailsFetcher onNavigate={handleNavigate} />} />

                    <Route path="/event/:eventId" element={<EventDetailsFetcher onNavigate={handleNavigate} />} />
                </Routes>
            </main>

            {location.pathname !== '/' && (
                <>
                    {/* Advanced Glass Quick Actions - Left (Home & Call) */}
            <div className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-[50] flex flex-col gap-4 md:gap-6">
                <button
                    onClick={() => handleNavigate('home')}
                    className="group relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-all duration-500"
                >
                    <div className="absolute inset-0 bg-primary/80 backdrop-blur-xl rounded-2xl rotate-45 border border-white/20 shadow-[0_15px_30px_rgba(0,0,0,0.3)] group-hover:rotate-[225deg] transition-all duration-700"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <i className="fa-solid fa-house text-accent text-lg md:text-xl group-hover:scale-110 transition-transform"></i>
                        <span className="hidden md:block text-[8px] font-bold uppercase tracking-[0.2em] text-accent mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-outfit">Home</span>
                    </div>
                </button>

                <button
                    onClick={() => window.location.href = `tel:+${process.env.REACT_APP_PHONE || '917997666551'}`}
                    className="group relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-all duration-500"
                >
                    <div className="absolute inset-0 bg-white/70 backdrop-blur-xl rounded-full border border-primary/10 shadow-[0_15px_30px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-all duration-500"></div>
                    <div className="relative z-10 flex flex-col items-center top-0.5 md:top-1">
                        <i className="fa-solid fa-phone-volume text-primary text-lg md:text-xl group-hover:animate-shake transition-transform"></i>
                        <span className="hidden md:block text-[7px] font-black uppercase tracking-widest text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity font-outfit">Call</span>
                    </div>
                </button>
            </div>

            {/* Advanced Glass Quick Actions - Right (Donate & WhatsApp) */}
            <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[50] flex flex-col gap-4 md:gap-6 items-end">
                <button
                    onClick={() => window.open(`https://wa.me/${process.env.REACT_APP_PHONE || '917997666551'}`, '_blank')}
                    className="group relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-all duration-500"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#25D366] to-[#128C7E] opacity-90 backdrop-blur-xl rounded-2xl -rotate-12 group-hover:rotate-0 transition-all duration-500 border border-white/30 shadow-[0_15px_30px_rgba(37,211,102,0.3)]"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <i className="fa-brands fa-whatsapp text-white text-xl md:text-2xl group-hover:scale-110 transition-transform"></i>
                        <span className="hidden md:block text-[7px] font-bold uppercase underline-offset-4 tracking-[0.2em] text-white mt-1 opacity-0 group-hover:opacity-100 transition-opacity font-outfit">Chat</span>
                    </div>
                </button>

                <button
                    onClick={() => handleNavigate('donate')}
                    className="group relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center transition-all duration-700"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent via-[#b8860b] to-accent opacity-95 backdrop-blur-2xl rounded-3xl group-hover:rounded-[3rem] border-4 border-white/20 shadow-[0_30px_60px_-15px_rgba(212,175,55,0.5)] rotate-12 group-hover:rotate-0 transition-all duration-700"></div>
                    <div className="relative z-10 flex flex-col items-center select-none">
                        <i className="fa-solid fa-hand-holding-heart text-black text-2xl md:text-3xl group-hover:scale-125 transition-transform animate-pulse"></i>
                        <span className="text-[9px] md:text-[10px] font-black uppercase mt-1 md:mt-1.5 tracking-[0.2em] md:tracking-[0.3em] text-black font-outfit">Donate</span>
                    </div>
                </button>
            </div>

                <Footer onNavigate={handleNavigate} />
                </>
            )}
        </div>
    );
};

const ServiceDetailsFetcher = ({ onNavigate }) => {
    const { serviceId } = useParams();
    return <ServiceDetailsPage serviceId={serviceId} onNavigate={onNavigate} />;
};

const EventDetailsFetcher = ({ onNavigate }) => {
    const { eventId } = useParams();
    return <EventDetailsPage eventId={eventId} onNavigate={onNavigate} />;
};

export default function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}