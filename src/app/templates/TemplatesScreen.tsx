import React from 'react';
import { useTemplateStore } from '../../store/useTemplateStore';
import { useAppStore } from '../../store/useAppStore';
import { Card } from '../../components/ui/Card';
import { LayoutTemplate, Lock, Copy, Sparkles, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export default function TemplatesScreen() {
    const { templates } = useTemplateStore();
    const { isPremium } = useAppStore();
    const navigate = useNavigate();

    return (
        <div className="flex h-full flex-col px-4 pt-safe pb-24 overflow-x-hidden">
            <div className="mb-6 mt-8 px-2">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <h1 className="text-4xl font-black tracking-tight text-primary dark:text-cloud mb-1">Templates</h1>
                    <p className="text-slate dark:text-dark-text-secondary font-medium">Start with a proven packing list.</p>
                </motion.div>
            </div>

            <motion.div 
                className="flex-1 overflow-y-auto space-y-5 px-2"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                {templates.map(template => {
                    const isLocked = template.isPremium && !isPremium;
                    const cardStyle = isLocked 
                        ? 'border-slate/5 dark:border-white/5 opacity-80' 
                        : 'border-slate/5 dark:border-white/5 hover:border-accent/30 dark:hover:border-accent/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(255,107,107,0.08)]';

                    return (
                        <motion.div key={template.id} variants={itemVariants} layout>
                            <Card className={`group relative transition-all duration-300 ${!isLocked ? 'cursor-pointer active:scale-[0.98]' : ''} ${cardStyle} p-0 flex flex-col bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl shrink-0 overflow-hidden`}>
                                <div className="p-5 flex flex-col gap-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex gap-4 items-start w-full">
                                            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${template.isPremium ? 'bg-accent/10 dark:bg-accent/20 text-accent' : 'bg-secondary dark:bg-white/5 text-primary dark:text-cloud'}`}>
                                                <LayoutTemplate size={28} strokeWidth={2} />
                                            </div>
                                            <div className="flex-1 min-w-0 pr-2">
                                                <div className="flex items-center gap-2 mb-1">
                                                    {template.isPremium && (
                                                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-accent/10 text-accent dark:bg-accent/20">
                                                            Pro
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-xl font-black text-primary dark:text-cloud truncate tracking-tight mb-1">
                                                    {template.name}
                                                </h3>
                                                <p className="text-sm font-medium text-slate dark:text-dark-text-secondary line-clamp-2 leading-relaxed">
                                                    {template.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Action Footer */}
                                <div className="bg-slate/5 dark:bg-white/5 p-4 flex items-center justify-between mt-auto">
                                    <div className="text-xs font-bold text-slate dark:text-dark-text-secondary uppercase tracking-widest">
                                        {template.items.length} items included
                                    </div>
                                    {!isLocked ? (
                                         <button 
                                            className="px-4 py-2 bg-primary text-cloud dark:bg-cloud dark:text-primary rounded-xl text-sm font-bold shadow-md hover:scale-105 transition-transform flex items-center gap-2"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate('/create'); 
                                            }}
                                        >
                                            Use <ChevronRight size={16} />
                                        </button>
                                    ) : (
                                        <button 
                                            className="px-4 py-2 bg-slate/10 dark:bg-white/10 text-primary dark:text-cloud rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate/20 dark:hover:bg-white/20 transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate('/pro');
                                            }}
                                        >
                                            <Lock size={14} /> Unlock
                                        </button>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}
