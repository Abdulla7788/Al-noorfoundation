import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', msg: '' });

        try {
            // 1. Save to Firestore
            await addDoc(collection(db, 'contacts'), {
                ...formData,
                timestamp: new Date().toISOString()
            });

            // 2. Open WhatsApp as per original design
            const whatsappMsg = `Hi, I am ${formData.name}. I just sent a message regarding: ${formData.subject}. Please check the official portal for details.`;
            window.open(`https://wa.me/917997666551?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
            
            setStatus({ type: 'success', msg: 'Message Archived & WhatsApp Opened!' });
            setFormData({ name: '', email: '', subject: '', message: '' });
            e.target.reset();
        } catch (err) {
            console.error(err);
            setStatus({ type: 'error', msg: 'Database connection failed. Please try WhatsApp directly.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container py-32 min-h-screen relative overflow-hidden bg-slate-50">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <span className="text-accent text-[10px] font-black uppercase tracking-[0.6em] mb-4 block">Official Support</span>
                    <h1 className="text-4xl md:text-7xl font-black text-primary tracking-tighter leading-tight mb-8 italic">Contact <span className="text-accent italic">Our Team</span></h1>
                    <p className="max-w-2xl mx-auto text-slate-500 font-medium leading-relaxed italic border-l-4 border-accent pl-10">Have questions about our programs or want to get involved? We're here to help you every step of the way.</p>
                </div>

                {/* MAJESTIC CHAIRMAN ACCESS PANEL */}
                <div className="max-w-5xl mx-auto mb-32 bg-primary p-12 md:p-24 rounded-[4rem] md:rounded-[6rem] shadow-[0_50px_100px_-20px_rgba(4,47,36,0.3)] border border-white/10 relative overflow-hidden flex flex-col items-center text-center group">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
                    
                    <div className="relative z-10">
                        <div className="relative mb-12 inline-block">
                            <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-20 animate-pulse"></div>
                            <div className="absolute -inset-4 border border-white/10 rounded-full animate-spin-slow opacity-30"></div>
                            <img 
                              src="/manager.jpg" 
                              alt="Our Chairman Wasim Akram" 
                              className="relative z-10 w-44 h-44 md:w-72 md:h-72 rounded-[4rem] md:rounded-[6rem] object-cover border-8 border-white group-hover:scale-105 transition-transform duration-1000 shadow-2xl" 
                            />
                        </div>
                        
                        <h2 className="text-white text-4xl md:text-7xl font-black mb-4 tracking-tighter italic font-playfair">Wasim Akram</h2>
                        <span className="text-accent text-[11px] font-black uppercase tracking-[0.8em] mb-12 block font-outfit border-y border-white/5 py-4">Chairman & Visionary</span>
                        
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <button 
                                onClick={() => window.location.href = 'tel:+917997666551'}
                                className="w-full sm:w-auto bg-white/10 backdrop-blur-3xl border border-white/20 px-12 py-5 rounded-2xl text-white font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all flex items-center justify-center gap-4"
                            >
                                <i className="fa-solid fa-phone"></i> Call Office
                            </button>
                            <button 
                                onClick={() => window.open('https://wa.me/917997666551', '_blank')}
                                className="w-full sm:w-auto bg-accent text-black px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-2xl flex items-center justify-center gap-4 group/wa"
                            >
                                <i className="fa-brands fa-whatsapp text-lg"></i> Chat Direct
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
                    <div className="space-y-12">
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all">
                            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-accent text-3xl mb-8 group-hover:bg-accent group-hover:text-black transition-all">
                                <i className="fa-solid fa-map-location-dot"></i>
                            </div>
                            <h3 className="text-2xl font-black text-primary mb-4 tracking-tight">Our Location</h3>
                            <p className="text-slate-500 font-medium leading-relaxed font-inter italic">Madinapadu Village, Dachepalli Mandal,<br/>Palnadu District, Pin: 522414.</p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-12">
                            {[
                                { icon: 'phone-volume', label: 'Call Us', val: '+91 79976 66551', color: 'bg-emerald-500' },
                                { icon: 'envelope-open-text', label: 'Email Us', val: 'foundationalnoor77@gmail.com', color: 'bg-blue-500' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all">
                                    <div className={`w-14 h-14 rounded-2xl ${item.color} text-white flex items-center justify-center text-xl mb-6 shadow-lg group-hover:scale-110 transition-all`}>
                                        <i className={`fa-solid fa-${item.icon}`}></i>
                                    </div>
                                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">{item.label}</span>
                                    <p className="text-slate-900 font-black text-sm tracking-tight">{item.val}</p>
                                </div>
                            ))}
                        </div>

                        {/* Google Maps Integration */}
                        <div className="h-[500px] rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15317.026771614917!2d79.8660882!3d16.6025114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4b0086c758557b%3A0xc02e1f5798e94b7e!2sMadinapadu%2C%20Andhra%20Pradesh%20522414!5e0!3m2!1sen!2sin!4v1712646600000!5m2!1sen!2sin" 
                                className="w-full h-full grayscale border-none filter contrast-125 brightness-90 transition-all duration-700 hover:grayscale-0"
                                allowFullScreen="" 
                                loading="lazy"
                                title="Foundation Location"
                            ></iframe>
                        </div>

                    </div>

                    <div className="space-y-8">
                        <div className="bg-white p-12 lg:p-16 rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <h2 className="text-4xl font-black mb-12 text-primary leading-tight">Send us a <span className="text-accent italic">Message</span></h2>
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Full Name</label>
                                        <input type="text" name="name" placeholder="E.g. Shaik Shavali" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-5 px-8 text-slate-900 focus:border-accent focus:bg-white outline-none transition-all font-bold placeholder-slate-300" onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Email Address</label>
                                        <input type="email" name="email" placeholder="example@mail.com" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-5 px-8 text-slate-900 focus:border-accent focus:bg-white outline-none transition-all font-bold placeholder-slate-300" onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Subject</label>
                                        <input type="text" name="subject" placeholder="How can we help?" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-5 px-8 text-slate-900 focus:border-accent focus:bg-white outline-none transition-all font-bold placeholder-slate-300" onChange={handleChange} />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Your Message</label>
                                        <textarea name="message" rows="5" placeholder="Write your message here..." required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-5 px-8 text-slate-900 focus:border-accent focus:bg-white outline-none resize-none transition-all font-bold placeholder-slate-300" onChange={handleChange}></textarea>
                                    </div>
                                </div>
                                {status.msg && (
                                    <p className={`text-[10px] font-black uppercase tracking-[0.6em] text-center mb-6 ${status.type === 'error' ? 'text-red-500' : 'text-accent'}`}>{status.msg}</p>
                                )}

                                <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-accent hover:bg-black hover:text-white py-6 rounded-3xl text-xl font-black shadow-2xl transition-all flex items-center justify-center gap-4">
                                     {isSubmitting ? 'SENDING...' : 'Send via WhatsApp'} <i className="fa-brands fa-whatsapp"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
