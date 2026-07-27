import React, { useState, useEffect } from 'react';
import { FadeInSection } from '../components/Shared';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const fallbackPrograms = [
    {
        id: 'madina_masjid_appeal',
        title: 'MADINA MASJID - UNDER CONSTRUCTION',
        category: 'DONATION APPEAL',
        status: 'URGENT - IN PROGRESS',
        venue: 'Madinapadu, Dachepalli, Palnadu Dist - 522414',
        image: '/madina_masjid_poster.jpg',
        description: 'MADINA MASJID IN MADINAPADU, DACHEPALLI IS CURRENTLY UNDER CONSTRUCTION AND URGENTLY NEEDS MORE DONATIONS. IF INTERESTED TO DONATE PLEASE DONATE AND FOR MORE DETAILS CONTACT US.',
        progress: 45,
        details: 'Project Estimate: ₹65,80,000/- | Site Plan: 27\'3" x 40\'0" Main Masjid Hall | Bank: Union Bank of India (A/C: 158010100133970, IFSC: UBIN0CG7023) | PhonePe/GooglePay: 9963520127, 7997666552.',
        updatedAt: '2026-07-27'
    },
    {
        id: 'sewing_training_program',
        title: 'WOMEN SEWING MACHINE TRAINING & CERTIFICATION',
        category: 'VOCATIONAL SKILLS',
        status: 'ACTIVE BATCH',
        venue: 'Near Noor Masjid, Madinapadu Road, Dachepalli',
        image: '/SWEEING.jpg',
        description: 'Free 5-month vocational training course providing practical tailoring skills, certification, and free machine distribution to empower local women.',
        progress: 75,
        details: 'Total 150 women are currently enrolled across 2 daily batches (10 AM - 1 PM & 1 PM - 5 PM). Over 90 participants have mastered basic & advanced garment construction.',
        updatedAt: '2026-07-20'
    },
    {
        id: 'clean_water_borewell',
        title: 'VILLAGE SOLAR BOREWELL IMPLEMENTATION',
        category: 'RURAL HEALTH & WATER',
        status: 'INSTALLATION PHASE',
        venue: 'Madinapadu Rural Clusters, Palnadu District',
        image: '/borewell.jpg',
        description: 'Installing deep solar-powered borewells to provide clean and safe drinking water to water-scarce rural habitats.',
        progress: 80,
        details: 'Geological survey and drilling completed for 3 new target points. Filtration system installation and solar pump integration are currently underway.',
        updatedAt: '2026-07-15'
    }
];

const CurrentProgramsPage = ({ onNavigate }) => {
    const [programs, setPrograms] = useState(fallbackPrograms);
    const [zoomImage, setZoomImage] = useState(null);

    useEffect(() => {
        const fetchCurrentPrograms = async () => {
            try {
                const q = query(collection(db, 'current_programs'), orderBy('createdAt', 'desc'));
                const snapshot = await getDocs(q);
                if (!snapshot.empty) {
                    const fetched = snapshot.docs.map(docSnap => ({
                        id: docSnap.id,
                        ...docSnap.data()
                    }));
                    setPrograms(fetched);
                }
            } catch (err) {
                console.error('Error fetching current programs from Firestore:', err);
            }
        };

        fetchCurrentPrograms();
    }, []);

    return (
        <div className="page-container py-32 bg-slate-950 text-white min-h-screen font-outfit">
            
            {/* Fullscreen Poster Image Zoom Modal */}
            {zoomImage && (
                <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 overflow-auto">
                    <button 
                        onClick={() => setZoomImage(null)}
                        className="fixed top-6 right-6 z-[310] bg-white/20 text-white hover:bg-white hover:text-black w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold transition-all shadow-2xl"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                    <img 
                        src={zoomImage} 
                        alt="High Resolution Program Poster" 
                        className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl border border-white/20 my-auto"
                    />
                </div>
            )}

            <div className="container mx-auto px-6 max-w-7xl">
                
                {/* Header Banner */}
                <div className="text-center mb-24 space-y-6">
                    <span className="inline-block px-6 py-2 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-black uppercase tracking-[0.4em]">
                        OUR CURRENT ACTIVITY
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black text-white font-playfair tracking-tight leading-tight uppercase">
                        CURRENT <span className="text-accent italic font-outfit">PROGRAMS</span>
                    </h1>
                    <p className="max-w-3xl mx-auto text-slate-300 text-base md:text-xl font-light leading-relaxed border-l-2 border-accent/60 pl-6 text-left md:text-center">
                        Explore real-time ongoing projects, training initiatives, and development milestones currently active on the ground at Al-Noor Foundation.
                    </p>
                </div>

                {/* Programs Grid */}
                <div className="space-y-16">
                    {programs.map((program, index) => (
                        <FadeInSection key={program.id || index} delay={index * 150}>
                            <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-6 md:p-12 border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.6)] hover:border-accent/40 transition-all duration-500 group">
                                <div className="grid lg:grid-cols-12 gap-10 items-center">
                                    
                                    {/* Image Container with Zoom capability */}
                                    <div 
                                        onClick={() => setZoomImage(program.image || '/madina_masjid_poster.jpg')} 
                                        className="lg:col-span-5 relative h-80 md:h-[420px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl cursor-pointer group/img bg-black/80"
                                    >
                                        <img 
                                            src={program.image || '/madina_masjid_poster.jpg'} 
                                            alt={program.title} 
                                            className="w-full h-full object-contain md:object-cover group-hover/img:scale-105 transition-transform duration-700 filter brightness-95 group-hover/img:brightness-100" 
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="bg-accent text-black font-black text-xs px-5 py-2.5 rounded-full uppercase tracking-widest shadow-2xl flex items-center gap-2">
                                                <i className="fa-solid fa-magnifying-glass-plus"></i> View Full Poster
                                            </span>
                                        </div>
                                        <div className="absolute top-6 left-6 flex flex-col gap-2">
                                            <span className="bg-accent text-black font-black text-[9px] px-5 py-2 rounded-full uppercase tracking-widest shadow-2xl">
                                                {program.category || 'PROGRAM'}
                                            </span>
                                            {program.status && (
                                                <span className="bg-primary/90 text-white font-black text-[8px] px-4 py-1.5 rounded-full uppercase tracking-widest border border-white/20">
                                                    {program.status}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Info & Activity Details */}
                                    <div className="lg:col-span-7 space-y-6">
                                        <div className="flex items-center gap-3 text-accent text-xs font-black tracking-widest uppercase">
                                            <i className="fa-solid fa-location-dot"></i>
                                            <span>{program.venue || 'Madinapadu, Dachepalli'}</span>
                                        </div>

                                        <h2 className="text-3xl md:text-4xl font-black text-white font-playfair leading-tight uppercase group-hover:text-accent transition-colors">
                                            {program.title}
                                        </h2>

                                        <p className="text-white text-base md:text-lg font-bold leading-relaxed bg-white/5 p-6 rounded-2xl border border-white/10">
                                            {program.description}
                                        </p>

                                        {program.details && (
                                            <div className="space-y-2">
                                                <h4 className="text-xs font-black uppercase text-accent tracking-widest flex items-center gap-2">
                                                    <i className="fa-solid fa-bars-progress"></i> Activity Progress & Update:
                                                </h4>
                                                <p className="text-slate-300 text-sm leading-relaxed font-light">
                                                    {program.details}
                                                </p>
                                            </div>
                                        )}

                                        {program.progress !== undefined && (
                                            <div className="space-y-2 pt-2">
                                                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-300">
                                                    <span>Completion Status</span>
                                                    <span className="text-accent">{program.progress}%</span>
                                                </div>
                                                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden border border-white/10">
                                                    <div 
                                                        className="h-full bg-gradient-to-r from-accent via-yellow-400 to-accent rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]" 
                                                        style={{ width: `${program.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-4 pt-4">
                                            <button 
                                                onClick={() => onNavigate('donate')} 
                                                className="bg-accent text-black px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:-translate-y-1 hover:bg-white transition-all font-outfit flex items-center gap-3"
                                            >
                                                <i className="fa-solid fa-heart text-red-600"></i> Support This Program
                                            </button>
                                            <button 
                                                onClick={() => onNavigate('contact')} 
                                                className="bg-white/10 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border border-white/20 hover:bg-white hover:text-black transition-all font-outfit"
                                            >
                                                Inquire / Contact Us
                                            </button>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default CurrentProgramsPage;
