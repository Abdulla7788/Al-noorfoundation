import React, { useState, useEffect } from 'react';
import { FadeInSection } from '../components/Shared';
import { db } from '../firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';

const GalleryPage = ({ onImageClick }) => {
    const [filter, setFilter] = useState('all');
    const [apiImages, setApiImages] = useState([]);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    category: doc.data().category?.toLowerCase()
                }));
                setApiImages(data.map(img => ({
                    id: img.id,
                    category: img.category,
                    src: img.imageUrl,
                    alt: img.title
                })));
            } catch (err) {
                console.error('Gallery Fetch Error:', err);
            }
        };
        fetchImages();
    }, []);


    const localItems = [
        { id: 'l1', category: 'education', src: 'education.jpg', alt: 'Sustainable Education Labs' },
        { id: 'l2', category: 'food', src: 'food1.jpg', alt: 'Nutrition Support Program' },
        { id: 'l3', category: 'relief', src: 'bedsheets.jpg', alt: 'Seasonal Relief Distribution' },
        { id: 'l4', category: 'community', src: 'borewell.jpg', alt: 'Safe Water Borewell Inauguration' },
        { id: 'l5', category: 'relief', src: 'clothes.jpg', alt: 'Clothing Drive for Vulnerable Groups' },
        { id: 'l6', category: 'community', src: 'Community.jpg', alt: 'Community Empowerment Meeting' },
        { id: 'l7', category: 'food', src: 'festival grocorries.jpg', alt: 'Festival Grocery Distribution' },
        { id: 'l8', category: 'food', src: 'food2.jpg', alt: 'Direct Nutritonal Assistance' },
        { id: 'l9', category: 'food', src: 'food3.jpg', alt: 'Hot Meal Initiative' },
        { id: 'l10', category: 'food', src: 'food4.jpg', alt: 'Elderly Support Program' },
        { id: 'l11', category: 'food', src: 'food5.jpg', alt: 'Crisis Relief Supplies' },
        { id: 'l12', category: 'food', src: 'food6.jpg', alt: 'Village Outreach Food Kits' },
        { id: 'l13', category: 'empowerment', src: 'SWEEING.jpg', alt: 'Women Tailoring Training' },
        { id: 'l14', category: 'empowerment', src: 'sweeing 1.jpg', alt: 'Skill Development Workshop' },
        { id: 'l15', category: 'empowerment', src: 'sweing2.jpg', alt: 'Micro-Entrepreneurship Kits' },
        { id: 'l16', category: 'impact', src: 'cover.jpg', alt: 'Al-Noor Foundation Official Flyer' },
    ];

    const galleryItems = [...apiImages, ...localItems];
    const filteredItems = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);


    return (
        <div className="page-container py-32 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-32">
                    <span className="text-accent text-[10px] font-black uppercase tracking-[0.6em] mb-4 block">Visual Chronicles</span>
                    <h1 className="text-6xl md:text-8xl font-black text-primary tracking-tighter leading-tight">Media <span className="text-accent italic">Library</span></h1>
                    <p className="max-w-2xl mx-auto text-slate-500 font-medium mt-8 leading-relaxed italic border-l-4 border-accent pl-10">Capturing the moments where hope meets action on the ground in Madinapadu and beyond.</p>
                </div>

                <div className="flex justify-center flex-wrap gap-3 mb-24">
                    {['all', 'education', 'relief', 'food', 'community', 'empowerment', 'impact'].map(f => (
                        <button 
                            key={f}
                            onClick={() => setFilter(f)} 
                            className={`px-8 md:px-10 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-500 border ${filter === f ? 'bg-primary border-primary text-accent shadow-2xl scale-110' : 'bg-white border-slate-100 text-slate-400 hover:border-accent hover:text-primary'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {filteredItems.map((item, index) => (
                        <FadeInSection key={item.id} delay={index * 50}>
                            <div 
                                onClick={() => onImageClick(item.src)}
                                className="group relative rounded-[3.5rem] overflow-hidden bg-white shadow-2xl border-4 border-white h-[450px] cursor-pointer"
                            >
                                <img src={item.src} alt="Al-Noor Foundation Gallery" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                                    <i className="fa-solid fa-expand text-white text-4xl opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-y-10 group-hover:translate-y-0"></i>
                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                </div>

                <div className="mt-40 bg-primary p-20 md:p-32 rounded-[5rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('/Community.png')] bg-cover opacity-10 pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <h3 className="text-5xl md:text-6xl font-black text-white mb-10 tracking-tighter leading-tight italic">Documenting the <span className="text-accent">Change</span></h3>
                        <p className="text-emerald-100/30 font-black text-[10px] uppercase tracking-[0.5em] mb-12">Every photo represents lives impacted by your support.</p>
                        <a 
                            href="https://www.instagram.com/foundationalnoor?igsh=MWhibDg4Y3g4ZXltbQ==" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-accent text-black px-12 py-5 rounded-3xl font-black text-xs tracking-widest hover:bg-white transition-all shadow-2xl inline-flex items-center"
                        >
                            Follow our Instagram <i className="fab fa-instagram ml-4 text-sm"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GalleryPage;
