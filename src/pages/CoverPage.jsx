import React from 'react';
import { useNavigate } from 'react-router-dom';

const CoverPage = () => {
    const navigate = useNavigate();

    const handleExplore = () => {
        navigate('/home');
    };

    return (
        <div className="relative w-full h-screen overflow-hidden font-outfit bg-primary flex items-center justify-center">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent)] pointer-events-none"></div>

            {/* Main Content Card */}
            <div className="relative z-10 w-[90%] max-w-5xl bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col items-center py-16 md:py-24 px-6 text-center">
                
                {/* Background Image (Reduced Size & Contained) */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <img 
                        src="/cover.jpg" 
                        alt="Al-Noor Foundation Cover" 
                        className="w-full h-full object-cover scale-105 animate-slow-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/40 to-primary/90"></div>
                </div>

                <div className="relative z-10 w-full flex flex-col items-center">
                    {/* Logo Section */}
                    <div className="mb-10 animate-fade-in-down">
                        <div className="w-20 h-20 md:w-28 md:h-28 bg-white rounded-2xl p-3 shadow-[0_0_40px_rgba(255,255,255,0.15)] transform hover:rotate-6 transition-transform duration-500">
                            <img src="/FLOGO.jpg" alt="Al-Noor Logo" className="w-full h-full object-contain" />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="max-w-3xl space-y-4">
                        <h2 className="text-accent text-[10px] md:text-xs font-black uppercase tracking-[0.5em] animate-fade-in">
                            Welcome to
                        </h2>
                        
                        <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-none animate-fade-in-up">
                            <span className="font-playfair block mb-1">AL-NOOR</span>
                            <span className="text-accent font-outfit text-3xl md:text-5xl block mt-1 opacity-90">FOUNDATION</span>
                        </h1>

                        <p className="text-white/50 text-base md:text-xl font-light max-w-xl mx-auto leading-relaxed animate-fade-in-up delay-300 font-outfit mt-6">
                            Dedicated to serving humanity through compassion, 
                            education, and sustainable community development.
                        </p>
                    </div>

                    {/* Action Button */}
                    <div className="mt-12 animate-fade-in-up delay-500">
                        <button 
                            onClick={handleExplore}
                            className="group relative px-10 py-4 bg-transparent border-2 border-accent text-accent overflow-hidden rounded-xl transition-all duration-500 hover:text-black shadow-[0_0_30px_rgba(212,175,55,0.1)]"
                        >
                            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                            <div className="relative z-10 flex items-center gap-3 text-xs md:text-sm font-black uppercase tracking-[0.3em]">
                                <span>Explore Website</span>
                                <i className="fa-solid fa-arrow-right-long group-hover:translate-x-2 transition-transform duration-500"></i>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

                {/* Bottom Decor */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30 animate-bounce">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scroll To Learn More</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
                </div>

                <style jsx>{`
                    @keyframes slow-zoom {
                        from { transform: scale(1); }
                        to { transform: scale(1.15); }
                    }
                    .animate-slow-zoom {
                        animation: slow-zoom 20s infinite alternate ease-in-out;
                    }
                    @keyframes fade-in-down {
                        from { opacity: 0; transform: translateY(-30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fade-in-down {
                        animation: fade-in-down 1s ease-out forwards;
                    }
                    @keyframes fade-in-up {
                        from { opacity: 0; transform: translateY(30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fade-in-up {
                        animation: fade-in-up 1s ease-out forwards;
                    }
                    @keyframes fade-in {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    .animate-fade-in {
                        animation: fade-in 1.5s ease-out forwards;
                    }
                    .delay-300 { animation-delay: 0.3s; }
                    .delay-500 { animation-delay: 0.5s; }
                `}</style>
            </div>
    );
};

export default CoverPage;
