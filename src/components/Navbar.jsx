import React, { useState, useEffect } from 'react';

const Navbar = ({ currentPage, onNavigate }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const navItems = [
        { id: 'home', name: 'Home' },
        { id: 'about', name: 'About Us' },
        { id: 'programs', name: 'Services' },
        { id: 'gallery', name: 'Gallery' },
        { id: 'events', name: 'Events' },
        { id: 'involved', name: 'Join as Volunteer' },
        { id: 'contact', name: 'Contact Us' }
    ];

    const handleNav = (page) => {
        onNavigate(page);
        setMobileMenuOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-[120] transition-all duration-500 border-b backdrop-blur-2xl ${isSticky ? 'bg-primary/90 py-4 shadow-2xl border-accent/10' : 'py-6 bg-primary/40 border-white/5'}`}>

            <nav className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center">
                    <button onClick={() => handleNav('home')} className="group flex items-center gap-4 relative z-[130]">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl border border-gray-100 group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                            <img src="/FLOGO.jpg" alt="Al-Noor" className="w-full h-full object-contain" />
                        </div>
                        <div className="text-3xl font-black tracking-tighter flex flex-col -gap-1">
                            <span className="font-playfair text-white">AL-NOOR</span>
                            <span className="text-[10px] font-black text-accent tracking-[0.4em] uppercase font-outfit">Foundation</span>
                        </div>
                    </button>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center ml-10 space-x-1">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 relative group font-outfit ${currentPage === item.id ? 'text-accent' : 'text-white/70 hover:text-white'}`}
                            >
                                <span className="relative z-10">{item.name}</span>
                                {currentPage === item.id ? (
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-[1.5px] bg-accent"></div>
                                ) : (
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-accent group-hover:w-8 transition-all duration-300"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4 md:gap-8">
                    {/* Desktop Donate Button */}
                    <div className="hidden lg:flex items-center gap-6">
                        <button 
                            onClick={() => handleNav('donate')} 
                            className="bg-accent text-black px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl hover:-translate-y-1 hover:scale-105 transition-all duration-500 border border-white/20 font-outfit"
                        >
                            Donate Now
                        </button>
                    </div>

                    {/* Mobile/Tablet Hamburger Indicator (Hidden on LG) */}
                    <button
                        onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                        className={`lg:hidden relative z-[220] w-14 h-14 flex flex-col justify-center items-center group rounded-2xl shadow-2xl transition-all duration-700 hover:scale-105 active:scale-95 ${isMobileMenuOpen ? 'bg-white border-2 border-primary/10' : 'bg-[#042f24] border-2 border-accent/30'}`}
                    >
                        <div className="relative w-7 h-5 flex flex-col justify-between">
                            <span className={`h-[2.5px] w-full rounded-full transition-all duration-500 origin-left ${isMobileMenuOpen ? 'bg-primary rotate-[42deg] w-[110%]' : 'bg-accent'}`}></span>
                            <span className={`h-[2.5px] w-full rounded-full transition-all duration-500 ${isMobileMenuOpen ? 'opacity-0 -translate-x-10' : 'bg-accent/60 w-3/4 ml-auto'}`}></span>
                            <span className={`h-[2.5px] w-full rounded-full transition-all duration-500 origin-left ${isMobileMenuOpen ? 'bg-primary -rotate-[42deg] w-[110%]' : 'bg-accent'}`}></span>
                        </div>
                    </button>
                </div>
            </nav>

            {/* Slide-out Menu Overlay from Right */}
            <div 
                className={`fixed inset-y-0 right-0 w-[80%] sm:w-[400px] bg-primary/95 backdrop-blur-3xl z-[200] flex flex-col items-center justify-start shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-all duration-700 py-32 overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Background Pattern */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                
                <div className="flex flex-col space-y-4 text-center z-10 w-full px-8">
                    {navItems.map((item, index) => (
                        <button
                            key={item.id}
                            onClick={() => handleNav(item.id)}
                            className={`text-3xl py-4 font-black text-white/90 tracking-tighter hover:text-accent transition-all duration-500 border-b border-white/5 font-playfair ${currentPage === item.id ? 'text-accent border-accent/20' : ''}`}
                        >
                            {item.name}
                        </button>
                    ))}
                    <div className="pt-12 w-full">
                        <button 
                            onClick={() => handleNav('donate')} 
                            className="bg-accent text-black w-full py-6 rounded-2xl text-xl font-black uppercase tracking-[0.3em] shadow-[0_30px_60px_-15px_rgba(212,175,55,0.4)] font-outfit"
                        >
                            Donate Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Click-away backdrop */}
            {isMobileMenuOpen && (
                <div 
                    onClick={() => setMobileMenuOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[190] lg:hidden"
                ></div>
            )}

        </header>
    );
};

export default Navbar;
