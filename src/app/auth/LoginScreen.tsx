import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { CarryCueLogo } from '../../components/ui/CarryCueLogo';

export default function LoginScreen() {
    const navigate = useNavigate();
    const { setUser } = useAppStore();
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = (provider: 'apple' | 'google') => {
        setIsLoggingIn(true);
        // Simulate login delay & animation
        setTimeout(() => {
            setUser({
                id: 'guest123',
                name: 'Guest User',
                email: 'guest@example.com',
                provider: provider
            });
            navigate('/settings', { replace: true });
        }, 2000);
    };

    return (
        <div className="flex h-[100dvh] flex-col bg-cloud pt-safe pb-safe dark:bg-dark-bg z-50 absolute inset-0 md:relative overflow-hidden justify-center items-center">
            {/* Background Decor */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-secondary rounded-full blur-[120px] opacity-40 pointer-events-none z-0"></div>
            <div className="absolute bottom-[0%] right-[-20%] w-[70%] h-[70%] bg-accent rounded-full blur-[140px] opacity-20 pointer-events-none z-0"></div>
            
            <header className="absolute top-0 left-0 w-full p-6 flex items-center justify-between relative z-20 pt-safe mt-2">
                <button 
                  onClick={() => navigate(-1)} 
                  disabled={isLoggingIn}
                  className={`p-3 rounded-full hover:bg-white/50 dark:hover:bg-white/10 active:scale-95 text-primary dark:text-cloud transition-all ${isLoggingIn ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}
                >
                    <ArrowLeft size={28} strokeWidth={2.5} />
                </button>
            </header>

            <AnimatePresence mode="wait">
                {isLoggingIn ? (
                    <motion.div 
                        key="loading"
                        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 0.5, type: "spring" }}
                        className="flex-1 flex flex-col items-center justify-center z-10 w-full px-6 pb-20 absolute inset-0"
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 360], scale: [1, 1.1, 1] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-white dark:bg-dark-card p-6 rounded-[32px] shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
                        >
                            <CarryCueLogo />
                        </motion.div>
                        <motion.p 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-primary dark:text-cloud font-black mt-8 text-xl tracking-tight"
                        >
                            Verifying your identity...
                        </motion.p>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="login-form"
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                        transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 25 }}
                        className="flex-1 flex flex-col justify-center w-full max-w-sm px-6 pb-20 z-10 relative"
                    >
                        <motion.div 
                            initial={{ rotate: -15, scale: 0.5 }}
                            animate={{ rotate: 0, scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="flex justify-center mb-8"
                        >
                           <div className="bg-white dark:bg-dark-card p-5 rounded-[32px] shadow-[0_20px_40px_rgba(0,0,0,0.06)]">
                               <CarryCueLogo />
                           </div>
                        </motion.div>
                        <h1 className="text-4xl font-black text-center text-primary dark:text-dark-text mb-4 tracking-tighter">Welcome back</h1>
                        <p className="text-center text-lg font-medium text-slate dark:text-dark-text-secondary mb-12">Save your packing lists and preferences securely in the cloud.</p>

                        <div className="space-y-4">
                            <motion.button 
                                whileTap={{ scale: 0.96 }}
                                onClick={() => handleLogin('apple')}
                                className="w-full h-16 bg-primary text-white dark:bg-white dark:text-black rounded-2xl flex items-center justify-center gap-4 font-black tracking-wide text-lg hover:bg-slate-800 transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.1)]"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.62-1.496 3.6-2.947 1.13-1.649 1.595-3.25 1.621-3.337-.035-.017-3.134-1.206-3.167-4.802-.026-3.003 2.45-4.444 2.56-4.509-1.424-2.083-3.626-2.316-4.417-2.348-1.954-.153-3.832 1.187-4.839 1.187zm1.187-5.068c.842-.999 1.408-2.392 1.254-3.793-1.196.048-2.651.815-3.528 1.837-.704.801-1.353 2.227-1.164 3.593 1.341.104 2.621-.659 3.438-1.637z"/>
                                </svg>
                                Continue with Apple
                            </motion.button>

                            <motion.button 
                                whileTap={{ scale: 0.96 }}
                                onClick={() => handleLogin('google')}
                                className="w-full h-16 bg-white dark:bg-[#1f1f1f] text-primary dark:text-white rounded-2xl flex items-center justify-center gap-4 font-black tracking-wide text-lg hover:bg-slate-50 transition-colors border border-slate/10 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24">
                                     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                                Continue with Google
                            </motion.button>
                        </div>
                        
                        <p className="mt-10 text-center text-sm font-medium text-slate dark:text-dark-text-secondary w-full max-w-xs mx-auto opacity-70">
                            By continuing, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
