import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FadeInSection } from '../components/Shared';
import { auth, db, storage } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, getDoc, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const AdminDashboard = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Community');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });
    const [images, setImages] = useState([]);
    
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                navigate('/admin/login');
                return;
            }

            try {
                // Verify Role using Email as per your new setup
                const adminRef = doc(db, 'admins', user.email);
                const adminSnap = await getDoc(adminRef);

                if (adminSnap.exists() && adminSnap.data().role === 'admin') {
                    fetchImages();
                } else {
                    await signOut(auth);
                    navigate('/admin/login');
                }
            } catch (err) {
                console.error('Auth verification failed:', err);
                await signOut(auth);
                navigate('/admin/login');
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    const fetchImages = async () => {
        try {
            const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);
            const data = querySnapshot.docs.map(assetDoc => ({ id: assetDoc.id, ...assetDoc.data() }));
            setImages(data);
        } catch (err) {
            console.error('Failed to fetch images:', err);
        }
    };

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        setFile(selected);
        if (selected) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(selected);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file || !title) return setStatus({ type: 'error', msg: 'Please provide title and file' });

        setLoading(true);
        setStatus({ type: 'info', msg: 'Optimizing Asset...' });

        try {
            // STEP 1: Compress and Resize Image to stay within Firestore limits (~1MB)
            const compressedBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = (event) => {
                    const img = new Image();
                    img.src = event.target.result;
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        let width = img.width;
                        let height = img.height;

                        // Max dimension 1200px for good balance of quality/size
                        const MAX_SIZE = 1200;
                        if (width > height) {
                            if (width > MAX_SIZE) {
                                height *= MAX_SIZE / width;
                                width = MAX_SIZE;
                            }
                        } else {
                            if (height > MAX_SIZE) {
                                width *= MAX_SIZE / height;
                                height = MAX_SIZE;
                            }
                        }

                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        
                        // Convert to JPEG with quality 0.7 for optimal Firestore storage
                        resolve(canvas.toDataURL('image/jpeg', 0.7));
                    };
                    img.onerror = reject;
                };
                reader.onerror = reject;
            });

            setStatus({ type: 'info', msg: 'Synchronizing with Vault...' });

            // STEP 2: Save metadata and Base64 image directly to Firestore
            // This bypasses Firebase Storage CORS issues entirely.
            await addDoc(collection(db, 'gallery'), {
                title,
                category,
                imageUrl: compressedBase64,
                storagePath: 'internal_base64', // Marker that no external storage is used
                createdAt: new Date().toISOString()
            });

            setStatus({ type: 'success', msg: 'Asset successfully archived!' });
            setFile(null);
            setPreview(null);
            setTitle('');
            fetchImages();
        } catch (err) {
            console.error('Bypass Error:', err);
            setStatus({ type: 'error', msg: 'Vault synchronization failed.' });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, storagePath) => {
        if (!window.confirm('Are you sure you want to purge this asset?')) return;

        try {
            if (storagePath && storagePath !== 'internal_base64') {
                const storageRef = ref(storage, storagePath);
                await deleteObject(storageRef);
            }
            await deleteDoc(doc(db, 'gallery', id));
            fetchImages();
        } catch (err) {
            console.error(err);
            alert('Purge failed');
        }
    };

    const handleLogout = () => {
        signOut(auth);
        navigate('/admin/login');
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'RECENT';
        const date = new Date(dateString);
        return isNaN(date.getTime()) ? 'RECENT' : date.toLocaleDateString();
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="flex justify-between items-center mb-16">
                    <div>
                        <span className="text-accent text-[10px] font-black uppercase tracking-[0.6em] mb-4 block">Command Center</span>
                        <h1 className="text-5xl font-black text-primary tracking-tighter italic">Gallery <span className="text-accent">Manager</span></h1>
                    </div>
                    <button onClick={handleLogout} className="bg-white border-2 border-red-50 px-8 py-3 rounded-2xl text-[10px] font-black uppercase text-red-500 hover:bg-red-500 hover:text-white transition-all tracking-widest">Terminate Session</button>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1">
                        <div className="bg-white p-10 rounded-[3.5rem] shadow-2xl border border-slate-100 sticky top-32">
                            <h3 className="text-2xl font-black text-primary mb-8 tracking-tight border-b border-slate-50 pb-6">Upload Asset</h3>
                            <form onSubmit={handleUpload} className="space-y-6">
                                <div>
                                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2 block ml-2">Contextual Title</label>
                                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="E.g. Rural Water Success" className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold" />
                                </div>
                                <div>
                                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2 block ml-2">Pillar Category</label>
                                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold">
                                        <option value="Education">Education</option>
                                        <option value="Health">Health</option>
                                        <option value="Community">Community</option>
                                        <option value="Events">Events</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2 block ml-2">Visual File</label>
                                    <input type="file" onChange={handleFileChange} className="w-full text-xs font-bold text-slate-400 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-primary file:text-accent cursor-pointer" />
                                </div>
                                
                                {preview && (
                                    <div className="mt-6 rounded-2xl overflow-hidden shadow-lg aspect-video">
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}

                                {status.msg && (
                                    <p className={`text-[10px] font-black uppercase tracking-widest text-center ${status.type === 'error' ? 'text-red-500' : 'text-emerald-500'}`}>
                                        {status.msg}
                                    </p>
                                )}

                                <button type="submit" disabled={loading} className="w-full bg-primary text-accent py-5 rounded-2xl font-black tracking-widest shadow-xl hover:-translate-y-1 transition-all">
                                    {loading ? (status.msg.includes('%') ? status.msg : 'ARCHIVING...') : 'UPDATE GALLERY'}
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                        <div className="grid md:grid-cols-2 gap-6">
                            {images.map((img) => (
                                <FadeInSection key={img.id}>
                                    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 group">
                                        <div className="h-48 relative">
                                            <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
                                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleDelete(img.id, img.storagePath)} className="w-10 h-10 bg-red-500 text-white rounded-xl shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                                                    <i className="fas fa-trash-alt"></i>
                                                </button>
                                            </div>
                                            <div className="absolute bottom-4 left-4">
                                                <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest shadow-sm">{img.category}</span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h4 className="text-lg font-black text-primary tracking-tight truncate">{img.title}</h4>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Uploaded {formatDate(img.createdAt)}</p>
                                        </div>
                                    </div>
                                </FadeInSection>
                            ))}
                        </div>
                        {images.length === 0 && (
                            <div className="bg-white/50 border-2 border-dashed border-slate-200 rounded-[3rem] p-24 text-center">
                                <p className="text-slate-300 font-bold tracking-widest uppercase text-xs">No visual assets detected in vault.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;