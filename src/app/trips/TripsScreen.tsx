import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, BaggageClaim, Calendar, ChevronRight, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useTripStore } from '../../store/useTripStore';
import { useAppStore } from '../../store/useAppStore';
import { format } from 'date-fns';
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

export default function TripsScreen() {
  const navigate = useNavigate();
  const trips = useTripStore((state) => state.trips);
  const deleteTrip = useTripStore((state) => state.deleteTrip);
  const isPremium = useAppStore((state) => state.isPremium);

  const handleCreateTrip = () => {
      // Logic for free tier limits
      if (!isPremium && trips.length >= 10) {
          navigate('/pro');
          return;
      }
      navigate('/create');
  }

  return (
    <div className="flex min-h-full flex-col px-4 pt-safe pb-24 overflow-x-hidden">
      <div className="mb-6 mt-8 flex items-end justify-between px-2">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-black tracking-tight text-primary dark:text-cloud mb-1">Hi there!</h1>
          <p className="text-slate dark:text-dark-text-secondary font-medium">Ready for your next adventure?</p>
        </motion.div>
        {trips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <Button onClick={handleCreateTrip} className="h-14 w-14 rounded-full p-0 shrink-0 shadow-xl shadow-accent/30 hover:scale-105 transition-transform">
              <Plus size={28} strokeWidth={2.5} />
            </Button>
          </motion.div>
        )}
      </div>

      <motion.div 
        className="flex-1 space-y-5"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence mode="popLayout">
        {trips.length === 0 ? (
          <motion.div variants={itemVariants} key="empty">
            <Card className="flex flex-col items-center justify-center p-12 text-center shadow-sm border border-slate/5 dark:border-white/5 py-20 bg-gradient-to-br from-white to-slate/5 dark:from-dark-card dark:to-dark-bg">
                <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-secondary text-primary dark:bg-slate-800 dark:text-cloud shadow-inner">
                  <BaggageClaim size={48} strokeWidth={1.5} />
                </div>
                <h2 className="mb-3 text-2xl font-black text-primary dark:text-cloud">No trips packed yet</h2>
                <p className="mb-10 text-slate dark:text-dark-text-secondary w-5/6 mx-auto leading-relaxed">
                  Create your first trip and CarryCue will build your perfect packing list in seconds.
                </p>
                <Button onClick={() => navigate('/create')} className="px-8 py-6 rounded-2xl text-lg shadow-lg shadow-primary/20">
                    <Plus size={20} className="mr-2" /> Start Packing
                </Button>
              </Card>
          </motion.div>
        ) : (
          trips.map((trip) => {
            const totalItems = trip.checklistItems.length;
            const packedItems = trip.checklistItems.filter((i) => i.packed).length;
            const progress = totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);

            let statusColor = 'bg-slate/10 text-slate';
            let statusText = 'Not started';
            let cardStyle = 'border-slate/5 dark:border-white/5 hover:border-slate/15 dark:hover:border-white/10';
            
            if (progress === 100) {
              statusColor = 'bg-mint/10 text-mint dark:bg-mint/20';
              statusText = 'Packed';
              cardStyle = 'border-mint/30 dark:border-mint/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(46,213,115,0.05)]';
            } else if (progress > 0) {
              statusColor = 'bg-accent/10 text-accent dark:bg-accent/20';
              statusText = 'In progress';
              cardStyle = 'border-accent/20 dark:border-accent/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(255,107,107,0.05)]';
            }

            return (
              <motion.div 
                key={trip.id} 
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                layout
              >
                <Card 
                  className={`group relative cursor-pointer overflow-hidden transition-all duration-300 active:scale-[0.98] ${cardStyle} p-0 flex flex-col bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl`}
                  onClick={() => navigate(`/trip/${trip.id}`)}
                >
                  <div className="p-5 flex flex-col gap-5">
                      <div className="flex items-start justify-between">
                          <div className="flex gap-4 items-start w-full">
                              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary dark:bg-white/5 text-primary dark:text-cloud">
                                  <MapPin size={28} strokeWidth={2} />
                              </div>
                              <div className="flex-1 min-w-0 pr-2">
                                  <div className="flex items-center gap-2 mb-1">
                                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${statusColor}`}>
                                          {statusText}
                                      </span>
                                  </div>
                                  <h3 className="text-2xl font-black text-primary dark:text-cloud truncate tracking-tight">
                                      {trip.name || trip.destination}
                                  </h3>
                                  <div className="mt-1 flex items-center gap-3 text-sm font-medium text-slate dark:text-dark-text-secondary">
                                      <span className="flex items-center gap-1.5 opacity-80">
                                          <Calendar size={14} />
                                          {format(trip.startDate, 'MMM d')} - {format(trip.endDate, 'd')}
                                      </span>
                                      <span className="w-1 h-1 rounded-full bg-slate/30"></span>
                                      <span className="opacity-80">{trip.tripLength} days</span>
                                  </div>
                              </div>
                          </div>
                      </div>
                      
                      {/* Swipe / Action area mock (In a real app, use a swipeable library. For now, elegant button) */}
                      <button
                           onClick={(e) => {
                               e.stopPropagation();
                               deleteTrip(trip.id);
                           }}
                           className="absolute top-4 right-4 p-2.5 md:opacity-0 md:group-hover:opacity-100 rounded-full text-slate/30 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200 focus:opacity-100"
                       >
                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                       </button>
                    </div>

                    {/* Progress Footer */}
                    <div className="bg-slate/5 dark:bg-white/5 p-4 flex items-center gap-4">
                        <div className="flex-1">
                            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mb-2">
                                <span className={progress === 100 ? 'text-mint' : 'text-slate dark:text-dark-text-secondary'}>
                                    {packedItems} / {totalItems} Packed
                                </span>
                                <span className={progress === 100 ? 'text-mint' : 'text-primary dark:text-cloud'}>{progress}%</span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate/10 dark:bg-slate-800">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                                    className={`h-full rounded-full ${progress === 100 ? 'bg-mint' : 'bg-accent dark:bg-dark-accent'}`}
                                />
                            </div>
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-dark-card shadow-sm border border-slate/5 dark:border-white/5 text-slate shrink-0 group-hover:text-primary transition-colors">
                            {progress === 100 ? <CheckCircle2 size={16} className="text-mint" /> : <ChevronRight size={18} strokeWidth={2.5} />}
                        </div>
                    </div>
                </Card>
              </motion.div>
            );
          })
        )}
        </AnimatePresence>

        {trips.length > 0 && !isPremium && (
            <motion.div variants={itemVariants} layout>
                <Card className="mt-8 bg-gradient-to-r from-primary to-slate-800 text-cloud dark:from-slate-800 dark:to-slate-900 border-none shadow-xl shadow-primary/10">
                    <div className="flex items-center justify-between p-2">
                        <div>
                            <h4 className="font-bold flex items-center gap-2 text-lg">
                               <Sparkles size={20} className="text-accent" />
                               CarryCue Pro
                            </h4>
                            <p className="text-sm text-cloud/70 mt-1 font-medium">Unlock unlimited trips & templates.</p>
                        </div>
                        <Button variant="secondary" onClick={() => navigate('/pro')} className="rounded-xl px-5 font-bold shadow-md">Upgrade</Button>
                    </div>
                </Card>
            </motion.div>
        )}
      </motion.div>
    </div>
  );
}
