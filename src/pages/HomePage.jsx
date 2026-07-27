import React, { useState } from 'react';
import { FadeInSection, AnimatedCounter } from '../components/Shared';

const HomePage = ({ onNavigate }) => {
    const [showPosterModal, setShowPosterModal] = useState(false);

    return (
        <div className="page-container bg-transparent">
            {/* Fullscreen Poster Modal */}
            {showPosterModal && (
                <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 overflow-auto">
                    <button 
                        onClick={() => setShowPosterModal(false)}
                        className="fixed top-6 right-6 z-[310] bg-white/20 text-white hover:bg-white hover:text-black w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-all shadow-2xl cursor-pointer"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                    <img 
                        src="/madina_masjid_poster.jpg" 
                        alt="Madina Masjid Proposal Poster Full View" 
                        className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl border border-white/20 my-auto"
                    />
                </div>
            )}

            {/* 1. MAJESTIC HERO SECTION (Full-Screen Cover Page) */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pb-20">
                <div className="absolute inset-0 z-0">
                    <img 
                      src="/majestic_cover.png" 
                      alt="Al-Noor Foundation Borewell Project" 
                      className="w-full h-full object-cover object-center filter scale-105" 
                    />
                    {/* Sophisticated Emerald Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#042f24]/85 via-[#042f24]/30 to-[#042f24]/95"></div>
                </div>

                <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-24">
                    <FadeInSection>
                        <div className="flex flex-col items-center">
                            <div className="bg-white/5 backdrop-blur-3xl p-1.5 md:p-2.5 rounded-[4rem] md:rounded-[5.5rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.5)] border border-white/10 text-center mb-16">
                                <div className="bg-white/95 rounded-[3.5rem] md:rounded-[5rem] p-8 md:p-20 shadow-inner">
                                    <h1 className="text-3xl md:text-6xl font-light text-primary leading-[1.1] mb-8 md:mb-10 font-cormorant tracking-tight italic">
                                        "Building sustainable futures <span className="text-accent underline decoration-accent/20 underline-offset-8">for the most vulnerable</span> rural communities."
                                    </h1>
                                    <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-8">
                                        <button onClick={() => onNavigate('donate')} className="bg-primary text-accent px-8 md:px-14 py-4 md:py-6 text-lg md:text-xl rounded-[1.5rem] md:rounded-[2rem] shadow-2xl font-black hover:-translate-y-2 hover:bg-black transition-all duration-500 flex items-center justify-center group font-outfit">
                                            <i className="fa-solid fa-heart mr-3 animate-pulse"></i> Support Our Mission
                                        </button>
                                        <button onClick={() => onNavigate('involved')} className="bg-white border-2 border-primary/5 text-primary px-8 md:px-14 py-4 md:py-6 text-lg md:text-xl rounded-[1.5rem] md:rounded-[2.4rem] shadow-xl font-bold hover:bg-slate-50 transition-all duration-500 font-outfit">
                                            Join the Movement <i className="fa-solid fa-arrow-right-long ml-3 group-hover:translate-x-2 transition-transform"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeInSection>
                </div>
                
                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                    <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-accent/50 to-white/0"></div>
                </div>
            </section>

            {/* 2. MAJESTIC URGENT CAMPAIGN BANNER (Separation & Alignment Fix) */}
            <section className="container mx-auto px-6 mt-20 md:mt-32 mb-32">
                <FadeInSection>
                    <div className="relative isolate overflow-hidden bg-primary rounded-[3rem] md:rounded-[5rem] px-8 py-16 md:px-24 md:py-28 shadow-[0_50px_100px_-20px_rgba(4,47,36,0.3)] border border-white/10 group">
                        {/* Background Elements */}
                        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-emerald-900 opacity-95"></div>
                        <img 
                          src="/borewell.png" 
                          alt="Campaign" 
                          className="absolute inset-0 -z-20 h-full w-full object-cover object-center filter contrast-125 brightness-50 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"
                        />
                        
                        <div className="relative z-10 grid lg:grid-cols-[1fr,400px] gap-16 items-center">
                            <div className="text-left">
                                <div className="flex items-center gap-3 mb-8">
                                    <span className="relative flex h-3 w-3">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                                    </span>
                                    <span className="text-white text-[11px] font-black uppercase tracking-[0.5em] font-outfit">Live Campaign</span>
                                </div>
                                
                                <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-8 md:mb-10 font-cormorant tracking-tight">
                                    Clean Water <br/>
                                    <span className="text-accent italic font-medium">for Remote Villages</span>
                                </h2>
                                
                                <p className="text-emerald-100/60 text-base md:text-xl font-medium leading-relaxed max-w-xl font-outfit">
                                    Help us reach our goal of installing 50 sustainable borewells before the dry season begins. Every drop matters.
                                </p>
                            </div>

                            <div className="lg:justify-self-end w-full">
                                <div className="bg-white/5 backdrop-blur-3xl p-6 md:p-8 lg:p-10 rounded-[3.5rem] border border-white/10 shadow-2xl flex flex-col justify-center min-h-[350px]">
                                    {/* Cover Poster Image Displayed at Current Progress */}
                                    <div className="relative group cursor-pointer overflow-hidden rounded-[2rem] border border-white/20 mb-6 bg-black/80 shadow-2xl" onClick={() => setShowPosterModal(true)}>
                                        <img 
                                            src="/madina_masjid_poster.jpg" 
                                            alt="Madina Masjid Official Construction Poster" 
                                            className="w-full h-56 md:h-72 object-cover object-top group-hover:scale-105 transition-transform duration-700 block" 
                                        />
                                        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                                            <span className="bg-accent text-black px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-2xl">
                                                <i className="fa-solid fa-magnifying-glass-plus"></i> Zoom Full Resolution Poster
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <div className="flex justify-between items-end mb-4">
                                            <span className="text-white/60 font-bold font-outfit text-xs uppercase tracking-widest">Progress</span>
                                            <span className="text-accent font-black font-outfit text-2xl">75%</span>
                                        </div>
                                        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-accent w-[75%] rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
                                        </div>
                                    </div>

                                    <button 
                                        onClick={() => onNavigate('donate')} 
                                        className="w-full bg-accent text-black py-6 rounded-2xl text-lg font-black uppercase tracking-widest shadow-[0_20px_40px_rgba(212,175,55,0.3)] hover:-translate-y-2 hover:bg-white transition-all duration-500 font-outfit group flex items-center justify-center"
                                    >
                                        Support This Goal <i className="fa-solid fa-arrow-right ml-4 group-hover:translate-x-2 transition-transform"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </section>            {/* 3. IMPACT SECTION (Stats) */}
            <section className="py-24 relative overflow-hidden bg-white mx-6 rounded-[5rem] mb-32 border border-slate-100 shadow-2xl">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid md:grid-cols-4 gap-12">
                        {[
                            { count: 1200, label: 'Lives Impacted', icon: 'users', color: '#0f3d2e' },
                            { count: 450, label: 'Students Helped', icon: 'user-graduate', color: '#d4af37' },
                            { count: 25000, label: 'Meals Provided', icon: 'bowl-food', color: '#0f3d2e' },
                            { count: 58, label: 'Villages Served', icon: 'house-chimney-window', color: '#d4af37' }
                        ].map((stat, i) => (
                            <div key={i} className="text-center group hover:-translate-y-4 transition-all duration-700">
                                <div className="flex justify-center mb-8">
                                    <div className="w-24 h-24 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-4xl shadow-xl group-hover:bg-primary group-hover:text-white transition-all duration-500" style={{color: stat.color}}>
                                        <i className={`fa-solid fa-${stat.icon}`}></i>
                                    </div>
                                </div>
                                <div className="text-5xl font-black text-primary mb-2 tracking-tighter">
                                    <AnimatedCounter target={stat.count} />+
                                </div>
                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] leading-relaxed max-w-[150px] mx-auto">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* 4. FEATURED CAMPAIGNS (Card-based UI) */}
            <section className="py-20 container mx-auto px-6 mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div className="max-w-2xl">
                        <span className="text-accent text-[10px] font-black tracking-[0.5em] uppercase mb-4 block">Proven Reach</span>
                        <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight tracking-tighter">Active <br/><span className="text-accent italic">Campaigns</span></h2>
                    </div>
                    <button onClick={() => onNavigate('programs')} className="text-primary font-black uppercase text-[10px] tracking-widest border-b-2 border-accent pb-2 hover:translate-x-2 transition-transform mt-8 md:mt-0">
                        Explore all Programs <i className="fas fa-long-arrow-alt-right ml-2"></i>
                    </button>
                </div>
                
                <div className="grid md:grid-cols-3 gap-10 md:gap-12">
                    {[
                        { title: 'Digital Literacy Units', img: '/education.png', icon: 'laptop-code', category: 'Education' },
                        { title: 'Safe Water Borewells', img: '/borewell.png', icon: 'faucet', category: 'Health' },
                        { title: 'Emergency Food Relief', img: '/Community.png', icon: 'box-open', category: 'Welfare' }
                    ].map((item, i) => (
                        <FadeInSection key={i} delay={i * 200}>
                            <div className="bg-white rounded-[3.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-gray-100 group cursor-default hover:shadow-2xl transition-all duration-700">
                                <div className="h-[450px] relative overflow-hidden">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 brightness-90 group-hover:brightness-100" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-10 left-10 text-white z-10 group-hover:-translate-y-4 transition-transform duration-500">
                                        <span className="bg-accent/40 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block border border-accent/20">{item.category}</span>
                                        <h3 className="text-3xl font-black leading-tight mb-8 pr-12">{item.title}</h3>
                                        <button onClick={() => onNavigate('donate')} className="btn btn-accent px-10 py-5 rounded-[1.5rem] shadow-2xl opacity-0 translate-y-20 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                                            Donate Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                </div>
            </section>

            {/* 5. JOIN THE ECOSYSTEM (Call to Action Blocks) */}
            <section className="py-20 container mx-auto px-6 mb-32">
                <div className="text-center mb-20">
                    <span className="text-accent text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">Take the next step</span>
                    <h2 className="text-4xl md:text-5xl font-black text-primary tracking-tighter leading-tight">Your Role in <br/><span className="text-accent italic">Our Mission</span></h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                    {[
                        { title: 'Donate Funds', desc: 'Sponsor a child\'s education or a village borewell project.', icon: 'hand-holding-heart', btn: 'Give Now', action: 'donate' },
                        { title: 'Become Volunteer', desc: 'Join our local teams on the ground in Madinapadu.', icon: 'users-gear', btn: 'Sign Up', action: 'involved' },
                        { title: 'Corporate Partner', desc: 'Align your CSR goals with sustainable rural impact.', icon: 'handshake', btn: 'Contact Us', action: 'contact' }
                    ].map((box, i) => (
                        <div key={i} className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100 group hover:bg-primary transition-all duration-700">
                            <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-3xl text-primary mb-10 group-hover:bg-accent group-hover:text-black transition-all">
                                <i className={`fa-solid fa-${box.icon}`}></i>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black text-primary mb-6 group-hover:text-white font-cormorant">{box.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed mb-10 group-hover:text-slate-300 font-outfit">{box.desc}</p>
                            <button onClick={() => onNavigate(box.action)} className="bg-accent text-black px-10 py-5 rounded-2xl shadow-xl font-black transition-all group-hover:bg-white group-hover:text-black hover:scale-105 font-outfit">
                                {box.btn}
                            </button>
                        </div>
                    ))}
                </div>
            </section>



            {/* 7. TESTIMONIALS SLIDER SECTION */}
            <section className="py-24 bg-white mx-6 rounded-[4rem] md:rounded-[5rem] mb-32 overflow-hidden relative shadow-2xl border border-slate-100">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <span className="text-accent text-5xl mb-8 block"><i className="fa-solid fa-quote-left opacity-30"></i></span>
                    <FadeInSection>
                        <p className="text-2xl md:text-4xl font-black text-primary leading-tight tracking-tighter italic mb-12 max-w-4xl mx-auto">
                            "Seeing the children at the Digital Lab flourish has been the highlight of my year. Al-Noor is truly local and truly effective."
                        </p>
                        <div className="flex flex-col items-center justify-center gap-6">
                            <div className="w-20 h-20 rounded-full bg-slate-100 p-1.5 border-4 border-accent shadow-xl">
                                <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                                    <i className="fa-solid fa-heart text-4xl text-accent"></i>
                                </div>
                            </div>
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* 8. NEWSLETTER SUBSCRIPTION */}
            <section className="py-24 container mx-auto px-6">
                <div className="bg-emerald-950 rounded-[3rem] md:rounded-[4rem] p-10 md:p-24 text-center relative overflow-hidden border border-white/5 shadow-[0_50px_100px_rgba(15,61,46,0.3)]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[50%] bg-gradient-to-b from-white/5 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 md:mb-10 tracking-tighter leading-tight font-cormorant">Stay Connected <br/><span className="text-accent underline decoration-accent/30 underline-offset-8">Impact Reports</span></h2>
                        <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4 md:gap-6">
                            <input type="email" placeholder="Your Email Address" className="flex-1 bg-white/10 border-2 border-white/20 rounded-[1.5rem] md:rounded-[2rem] py-5 px-8 text-white placeholder:text-white/40 focus:border-accent outline-none font-bold text-lg font-outfit" />
                            <button className="bg-accent text-black px-10 py-5 text-xl rounded-[1.5rem] md:rounded-[2rem] shadow-2xl font-black hover:bg-white hover:scale-105 transition-all font-outfit">Subscribe</button>
                        </div>
                        <p className="mt-8 md:mt-10 text-emerald-100/20 text-[10px] font-black uppercase tracking-[0.4em] font-outfit">Zero Spam • News of Change</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
