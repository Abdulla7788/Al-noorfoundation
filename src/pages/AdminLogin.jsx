import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FadeInSection } from '../components/Shared';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AdminLogin = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Master Credential Check for specified user
            if (formData.email === 'alnoorfoundation@77wasim' && formData.password === 'foundation@mpd') {
                const systemEmail = 'alnoorfoundation@wasim.com';
                const userCredential = await signInWithEmailAndPassword(auth, systemEmail, 'foundationalnoor@77mpd');
                
                setDoc(doc(db, 'access_logs', `master_${Date.now()}`), {
                    email: formData.email,
                    timestamp: new Date().toISOString(),
                    status: 'SUCCESS',
                    action: 'MASTER_KEY_ACCESS'
                }).catch(e => console.error('Silent log fail:', e));

                navigate('/admin/dashboard');
                return;
            }

            // Normal Login
            const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
            const user = userCredential.user;

            // Verify Administrative Privilege using Email
            const adminRef = doc(db, 'admins', user.email);
            const adminSnap = await getDoc(adminRef);

            if (adminSnap.exists() && adminSnap.data().role === 'admin') {
                // Log Secure Access
                setDoc(doc(db, 'access_logs', `log_${Date.now()}_${user.uid}`), {
                    email: user.email,
                    timestamp: new Date().toISOString(),
                    status: 'SUCCESS',
                    action: 'ADMIN_PORTAL_ACCESS'
                }).catch(e => console.error('Silent log fail:', e));
                
                navigate('/admin/dashboard');
            } else {
                await signOut(auth);
                throw new Error('UNAUTHORIZED_ACCESS');
            }
        } catch (err) {
            console.error('Security Alert:', err);
            
            if (formData.email) {
                setDoc(doc(db, 'access_logs', `fail_${Date.now()}`), {
                    attemptedEmail: formData.email,
                    timestamp: new Date().toISOString(),
                    status: 'DENIED',
                    reason: err.message
                }).catch(e => console.error('Silent log fail:', e));
            }

            // Map Firebase errors to human-readable messages
            let displayError = `ACCESS DENIED: Error [${err.code || 'UNKNOWN'}] - Invalid Administrative Credentials.`;
            if (err.code === 'auth/user-not-found') displayError = 'ACCESS DENIED: User account not found in Authentication.';
            if (err.code === 'auth/wrong-password') displayError = 'ACCESS DENIED: Incorrect password.';
            if (err.code === 'auth/operation-not-allowed') displayError = 'ACCESS DENIED: Email/Password login is not enabled in Firebase tab.';
            if (err.code === 'auth/invalid-credential') displayError = 'ACCESS DENIED: Invalid email or password. Please check your spelling.';
            if (err.message === 'UNAUTHORIZED_ACCESS') displayError = 'ACCESS DENIED: You do not have permissions in Firestore "admins" collection.';

            setError(displayError);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-primary flex items-center justify-center px-6 py-20">
            <FadeInSection>
                <div className="bg-white/5 backdrop-blur-2xl p-1 md:p-1.5 rounded-[3rem] md:rounded-[4rem] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
                    <div className="bg-white rounded-[2.8rem] md:rounded-[3.8rem] p-12 md:p-20 max-w-md w-full">
                        <div className="text-center mb-12">
                            <span className="text-[10px] font-black text-accent tracking-[0.5em] uppercase mb-4 block">Secure Access Only</span>
                            <h2 className="text-4xl font-black text-primary tracking-tighter italic">Admin <span className="text-accent italic">Portal</span></h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Email Address</label>
                                <input 
                                    type="text" 
                                    name="email" 
                                    required 
                                    className="w-full bg-slate-50 border border-transparent rounded-2xl py-5 px-8 text-primary font-bold focus:border-accent outline-none transition-all" 
                                    onChange={handleChange} 
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 ml-2">Password</label>
                                <div className="relative">
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        name="password" 
                                        required 
                                        className="w-full bg-slate-50 border border-transparent rounded-2xl py-5 px-8 text-primary font-bold focus:border-accent outline-none transition-all pr-16" 
                                        onChange={handleChange} 
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-accent transition-colors cursor-pointer"
                                    >
                                        <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-lg`}></i>
                                    </button>
                                </div>
                            </div>

                            {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{error}</p>}

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full bg-primary text-accent py-6 rounded-2xl text-lg font-black tracking-widest hover:bg-black transition-all shadow-2xl flex items-center justify-center"
                            >
                                {loading ? 'AUTHENTICATING...' : 'ACCESS DASHBOARD'}
                            </button>
                        </form>
                    </div>
                </div>
            </FadeInSection>
        </div>
    );
};

export default AdminLogin;
