import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { CheckCircle2, Star, ShieldCheck, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProScreen() {
    const { isPremium, setPremium } = useAppStore();
    const navigate = useNavigate();

    const handlePurchase = () => {
        // Mock RevenueCat
        setPremium(true);
        navigate('/');
    };

    if (isPremium) {
        return (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center bg-cloud dark:bg-dark-bg absolute inset-0 z-50">
                <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-32 h-32 bg-mint/20 text-mint rounded-[40px] flex items-center justify-center mb-8 rotate-12 shadow-[0_0_50px_rgba(46,213,115,0.3)]"
                >
                    <Star size={64} strokeWidth={2.5} />
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl font-black mb-4 text-primary dark:text-cloud"
                >
                    You are Pro
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-slate dark:text-dark-text-secondary mb-12 max-w-[280px]"
                >
                    Thank you for supporting CarryCue. All premium features are active.
                </motion.p>
                <Button size="lg" onClick={() => navigate('/')} className="px-8 shadow-lg shadow-primary/20">Back to Trips</Button>
            </div>
        )
    }

    return (
        <div className="flex h-[100dvh] flex-col bg-slate-900 border-none text-cloud pt-safe pb-safe relative z-50 absolute inset-0 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent rounded-full blur-[120px] opacity-20 pointer-events-none z-0"></div>
            <div className="absolute bottom-[10%] right-[-20%] w-[70%] h-[70%] bg-primary rounded-full blur-[140px] opacity-40 pointer-events-none z-0"></div>

            <div className="flex-1 overflow-y-auto px-6 py-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-accent font-bold text-sm mb-6 uppercase tracking-wider">
                        <Sparkles size={16} /> CarryCue Pro
                    </div>
                    <h1 className="text-5xl font-black tracking-tight leading-tight mb-4 drop-shadow-lg">Pack once.<br/>Reuse forever.</h1>
                    <p className="text-xl text-cloud/70 font-medium mb-10 drop-shadow-md">Unlock unlimited trips, custom templates, PDF exports, and family features.</p>
                </motion.div>
                
                <motion.div 
                    className="space-y-6 mb-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
                >
                    <Feature text="Unlimited trips & templates" delay={0.2} />
                    <Feature text="PDF checklists export" delay={0.3} />
                    <Feature text="Family packing mode" delay={0.4} />
                    <Feature text="Bag-by-bag organization" delay={0.5} />
                    <Feature text="One-time lifetime purchase" delay={0.6} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                >
                    <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 mb-4 text-cloud rounded-[30px] relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        <div className="flex justify-between items-start mb-2 relative z-10">
                            <div>
                                <span className="font-black text-2xl block mb-1">Pro Lifetime</span>
                                <span className="text-sm font-medium text-cloud/70">Pay once, keep it forever.</span>
                            </div>
                            <span className="font-black text-3xl text-accent drop-shadow-md">€19.99</span>
                        </div>
                    </Card>
                </motion.div>
            </div>

            <motion.div 
                className="flex-none p-6 space-y-4 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
            >
                <Button 
                    fullWidth 
                    size="lg" 
                    onClick={handlePurchase}
                    className="h-16 text-xl rounded-2xl bg-white text-slate-900 hover:bg-cloud active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)] font-black"
                >
                    Unlock Pro
                </Button>
                <button 
                    onClick={() => navigate(-1)} 
                    className="w-full text-center text-sm font-bold text-cloud/50 hover:text-cloud py-3 transition-colors uppercase tracking-widest"
                >
                    Continue free
                </button>
                <div className="flex items-center justify-center gap-2 text-cloud/40 text-xs mt-2 font-bold uppercase tracking-widest">
                    <ShieldCheck size={14} /> Secure transaction
                </div>
            </motion.div>
        </div>
    );
}

function Feature({ text, delay }: { text: string, delay: number }) {
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay, type: "spring", stiffness: 200 }}
            className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/5"
        >
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                <CheckCircle2 size={24} strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold drop-shadow-sm">{text}</span>
        </motion.div>
    )
}
