import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTripStore } from '../../store/useTripStore';
import { Card } from '../../components/ui/Card';
import { 
    Moon, Sun, Monitor, Trash2, Shield, Heart, ChevronRight, 
    User, Bell, Cloud, Thermometer, Star, HelpCircle, MessageSquare, LogOut, Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function SettingsScreen() {
    const { theme, setTheme, isPremium, user, setUser } = useAppStore();
    const { deleteTrip, trips } = useTripStore();
    const navigate = useNavigate();

    // Mock states for interactive UX
    const [notifications, setNotifications] = useState(true);
    const [reminders, setReminders] = useState(true);
    const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
    const [cloudSync, setCloudSync] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const clearAllData = () => {
        trips.forEach(t => deleteTrip(t.id));
        // Add minimal mock toast later if needed, direct action works for MVP
    }

    const handleLogout = () => {
        setIsLoggingOut(true);
        setTimeout(() => {
            setUser(null);
            setIsLoggingOut(false);
        }, 1500);
    }

    return (
        <div className="flex h-[100dvh] flex-col overflow-y-auto z-10 relative bg-cloud dark:bg-dark-bg">
            <AnimatePresence>
                {isLoggingOut && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-cloud/90 dark:bg-dark-bg/90 backdrop-blur-xl flex flex-col items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            className="flex flex-col items-center"
                        >
                            <LogOut size={48} className="text-slate mb-4 animate-pulse" />
                            <p className="text-primary dark:text-cloud text-2xl font-black tracking-tight">Signing out...</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="px-6 pt-safe pb-24">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-8 mt-12 flex justify-between items-end"
                >
                    <div>
                         <h1 className="text-4xl font-black tracking-tight text-primary dark:text-cloud mb-2">Settings</h1>
                         <p className="text-slate dark:text-dark-text-secondary font-medium text-lg">Manage your preferences and data.</p>
                    </div>
                </motion.div>

                <motion.div 
                    className="space-y-10"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    {/* Profile Section */}
                    <motion.div variants={itemVariants}>
                    {user ? (
                        <Card className="p-5 flex items-center gap-5 cursor-pointer hover:border-accent/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)] transition-all duration-300 border border-slate/5 dark:border-white/5 shadow-sm active:scale-[0.98]">
                            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center relative overflow-hidden text-accent font-black text-2xl uppercase shadow-inner">
                                {user.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-black text-primary dark:text-cloud mb-1 line-clamp-1">{user.name}</h2>
                                <p className="text-sm font-medium text-slate dark:text-dark-text-secondary line-clamp-1">{user.email}</p>
                            </div>
                            <div className="px-4 py-2 bg-slate/10 dark:bg-white/10 rounded-full text-xs font-bold text-slate dark:text-cloud tracking-widest uppercase">
                                {user.provider === 'apple' ? 'Apple' : 'Google'}
                            </div>
                        </Card>
                    ) : (
                        <Card 
                            onClick={() => navigate('/login')}
                            className="p-5 flex items-center gap-5 cursor-pointer hover:border-accent/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)] transition-all duration-300 border border-slate/5 dark:border-white/5 shadow-sm active:scale-[0.98]"
                        >
                            <div className="w-16 h-16 rounded-full bg-slate/10 dark:bg-white/5 flex items-center justify-center relative overflow-hidden text-slate dark:text-cloud shadow-inner">
                                <User size={32} />
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-black text-primary dark:text-cloud mb-1">Guest User</h2>
                                <p className="text-sm font-medium text-slate dark:text-dark-text-secondary">Sign in to save your data</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate/5 dark:bg-white/5 flex items-center justify-center text-slate">
                                <ChevronRight size={20} />
                            </div>
                        </Card>
                    )}
                    </motion.div>

                <motion.section variants={itemVariants}>
                    <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest pl-2 mb-4">Account & Pro</h3>
                    <Card className="p-2 space-y-1 bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl border border-slate/5 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <SettingRow 
                            icon={<Sparkles size={24} className={isPremium ? 'text-accent' : 'text-slate'} />} 
                            label={isPremium ? 'CarryCue Pro Active' : 'Unlock CarryCue Pro'} 
                            onClick={() => navigate('/pro')}
                            rightContent={
                                <div className="flex items-center gap-3">
                                  <span className={`text-[10px] font-black tracking-widest px-3 py-1.5 rounded-md ${isPremium ? 'bg-accent/10 text-accent' : 'bg-slate/10 text-slate dark:bg-white/10 dark:text-cloud'}`}>
                                      {isPremium ? 'PRO' : 'FREE'}
                                  </span>
                                  <ChevronRight size={20} className="text-slate/40" />
                                </div>
                            }
                        />
                         <SettingRow 
                            icon={<Cloud size={24} className="text-slate" />} 
                            label="Cloud Backup" 
                            onClick={() => setCloudSync(!cloudSync)}
                            rightContent={<Switch checked={cloudSync} onChange={() => setCloudSync(!cloudSync)} />}
                        />
                    </Card>
                </motion.section>

                <motion.section variants={itemVariants}>
                     <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest pl-2 mb-4">Preferences</h3>
                     <Card className="p-2 space-y-1 bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl border border-slate/5 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <SettingRow 
                            icon={<Thermometer size={24} className="text-slate" />} 
                            label="Temperature Unit" 
                            onClick={() => setTempUnit(tempUnit === 'C' ? 'F' : 'C')}
                            rightContent={
                                <div className="flex bg-slate/10 dark:bg-white/5 rounded-xl p-1 shadow-inner">
                                    <div className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300 ${tempUnit === 'C' ? 'bg-white dark:bg-dark-card shadow-sm text-primary dark:text-cloud scale-105' : 'text-slate dark:text-dark-text-secondary'}`}>°C</div>
                                    <div className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300 ${tempUnit === 'F' ? 'bg-white dark:bg-dark-card shadow-sm text-primary dark:text-cloud scale-105' : 'text-slate dark:text-dark-text-secondary'}`}>°F</div>
                                </div>
                            }
                        />
                        <SettingRow 
                            icon={<Monitor size={24} />} 
                            label="System Default" 
                            active={theme === 'system'} 
                            onClick={() => setTheme('system')} 
                        />
                        <SettingRow 
                            icon={<Sun size={24} />} 
                            label="Light Mode" 
                            active={theme === 'light'} 
                            onClick={() => setTheme('light')} 
                        />
                        <SettingRow 
                            icon={<Moon size={24} />} 
                            label="Dark Mode" 
                            active={theme === 'dark'} 
                            onClick={() => setTheme('dark')} 
                        />
                     </Card>
                </motion.section>

                 <motion.section variants={itemVariants}>
                     <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest pl-2 mb-4">Notifications</h3>
                     <Card className="p-2 space-y-1 bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl border border-slate/5 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <SettingRow 
                            icon={<Bell size={24} className="text-slate" />} 
                            label="Push Notifications" 
                            onClick={() => setNotifications(!notifications)}
                            rightContent={<Switch checked={notifications} onChange={() => setNotifications(!notifications)} />}
                        />
                         <SettingRow 
                            icon={<Heart size={24} className="text-slate opacity-70" />} 
                            label="Packing Reminders" 
                            onClick={() => setReminders(!reminders)}
                            rightContent={<Switch checked={reminders} onChange={() => setReminders(!reminders)} />}
                        />
                     </Card>
                </motion.section>

                <motion.section variants={itemVariants}>
                    <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest pl-2 mb-4">Support & Privacy</h3>
                    <Card className="p-2 space-y-1 bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl border border-slate/5 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                        <SettingRow 
                            icon={<Star size={24} className="text-amber-500 font-bold" />} 
                            label="Rate CarryCue" 
                            onClick={() => {}} 
                            rightContent={<ChevronRight size={20} className="text-slate/40" />}
                        />
                         <SettingRow 
                            icon={<HelpCircle size={24} className="text-slate" />} 
                            label="Help & FAQ" 
                            onClick={() => {}} 
                            rightContent={<ChevronRight size={20} className="text-slate/40" />}
                        />
                        <SettingRow 
                            icon={<MessageSquare size={24} className="text-slate" />} 
                            label="Contact Support" 
                            onClick={() => {}} 
                            rightContent={<ChevronRight size={20} className="text-slate/40" />}
                        />
                        <SettingRow 
                            icon={<Shield size={24} className="text-slate" />} 
                            label="Privacy Policy" 
                            onClick={() => {}} 
                            rightContent={<ChevronRight size={20} className="text-slate/40" />}
                        />
                        <SettingRow 
                            icon={<Trash2 size={24} className="text-white" />} 
                            label="Delete Local Data" 
                            onClick={clearAllData} 
                            danger
                        />
                    </Card>
                </motion.section>

                <motion.div variants={itemVariants}>
                {user && (
                    <div className="px-2 mt-4 mb-10">
                        <button 
                            onClick={handleLogout}
                            className="w-full p-4 rounded-xl font-black text-center transition-colors text-slate dark:text-dark-text-secondary border-2 border-slate/10 dark:border-white/10 hover:border-slate/20 dark:hover:border-white/20 active:bg-slate/5"
                        >
                            Sign Out
                        </button>
                    </div>
                )}
                </motion.div>

                <motion.div variants={itemVariants} className="text-center text-xs text-slate dark:text-dark-text-secondary pb-12 pt-8 opacity-50">
                    <div className="w-16 h-16 bg-white/50 dark:bg-white/5 rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate/10 dark:border-white/5 rotate-3">
                        <Monitor size={32} className="text-primary dark:text-cloud -rotate-3" />
                    </div>
                    <p className="font-black tracking-widest uppercase text-[12px] mb-2">CarryCue MVP</p>
                    <p className="font-medium">Version 1.0.0</p>
                </motion.div>
            </motion.div>
        </div>
        </div>
    );
}

function SettingRow({ icon, label, onClick, active, danger, rightContent, iconBg }: any) {
    return (
        <div 
            onClick={onClick}
            className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-200 border border-transparent ${active ? 'bg-white dark:bg-dark-card shadow-sm border-slate/10 dark:border-white/5' : 'hover:bg-slate/5 dark:hover:bg-white/5'} ${danger ? 'text-red-500 hover:bg-red-50 hover:border-red-500/10 dark:hover:bg-red-500/10' : 'text-primary dark:text-cloud'} active:scale-[0.98]`}
        >
            <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-[16px] flex items-center justify-center transition-all ${iconBg ? iconBg : danger ? 'bg-red-500 text-white' : active ? 'shadow-inner bg-accent/10 text-accent font-black scale-105' : 'bg-slate/5 dark:bg-white/5 text-slate'}`}>
                    {icon}
                </div>
                <span className="font-black text-lg tracking-tight">{label}</span>
            </div>
            {rightContent}
        </div>
    )
}

function Switch({ checked, onChange }: { checked: boolean, onChange: () => void }) {
    return (
        <div 
            onClick={(e) => { e.stopPropagation(); onChange(); }}
            className={`w-14 h-8 rounded-full flex items-center p-1 cursor-pointer transition-colors shadow-inner ${checked ? 'bg-accent' : 'bg-slate/20 dark:bg-slate/70'}`}
        >
            <motion.div 
                animate={{ x: checked ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="bg-white w-6 h-6 rounded-full shadow-md border border-slate/5" 
            />
        </div>
    )
}
