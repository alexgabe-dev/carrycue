import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BaggageClaim, MapPin, Users, Settings2, Check, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useTripStore } from '../../store/useTripStore';
import { generatePackingList } from '../../features/packing-generator/generator';
import { v4 as uuidv4 } from 'uuid';
import { Trip, TripType, BaggageType, PackingStyle } from '../../types';

const steps = ['Destination', 'Style', 'Travelers', 'Baggage', 'Preferences'];

export default function CreateTripFlow() {
  const navigate = useNavigate();
  const addTrip = useTripStore(state => state.addTrip);
  const [step, setStep] = useState(0);

  // Form state placeholder, a real app would use react-hook-form properly but keeping simple here to ensure it works
  const [formData, setFormData] = useState<Partial<Trip>>({
      destination: '',
      tripLength: 3,
      startDate: Date.now() + 86400000,
      endDate: Date.now() + 86400000 * 4,
      tripType: 'Weekend',
      travelers: [{ id: '1', name: 'Me', type: 'adult' }],
      baggageType: 'Carry-on',
      packingStyle: 'Balanced',
      preferences: {
          laundry: false, tech: true, toiletries: true, documents: true, medicine: true, activityGear: false, weatherExtras: false
      }
  });

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
      const now = Date.now();
      const newTrip: Trip = {
          ...formData as Trip,
          id: uuidv4(),
          createdAt: now,
          updatedAt: now,
          checklistItems: []
      };
      
      const items = generatePackingList(newTrip);
      newTrip.checklistItems = items;
      
      addTrip(newTrip);
      navigate(`/trip/${newTrip.id}`, { replace: true });
  }

  const renderStep = () => {
      switch(step) {
          case 0:
              return (
                  <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-slate dark:text-dark-text-secondary ml-2 uppercase tracking-wider">Where to?</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/50">
                                <MapPin size={24} />
                            </div>
                            <input 
                                type="text" 
                                placeholder="e.g. Paris, Tokyo or Cabin"
                                autoFocus
                                className="w-full pl-12 bg-white/70 backdrop-blur-md dark:bg-dark-card/70 border-2 border-transparent focus:border-accent dark:border-white/5 rounded-3xl p-5 text-xl font-bold focus:ring-4 focus:ring-accent/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] outline-none transition-all placeholder:text-slate/30 text-primary dark:text-cloud"
                                value={formData.destination}
                                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                            />
                        </div>
                      </div>
                      <div className="space-y-3 mt-8">
                        <label className="text-sm font-bold text-slate dark:text-dark-text-secondary ml-2 uppercase tracking-wider">Trip Length (Days)</label>
                        <div className="relative">
                           <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/50">
                                <Calendar size={24} />
                            </div>
                            <input 
                                type="number" 
                                min="1"
                                max="365"
                                className="w-full pl-12 bg-white/70 backdrop-blur-md dark:bg-dark-card/70 border-2 border-transparent focus:border-accent dark:border-white/5 rounded-3xl p-5 text-xl font-bold focus:ring-4 focus:ring-accent/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] outline-none transition-all text-primary dark:text-cloud"
                                value={formData.tripLength}
                                onChange={(e) => setFormData({...formData, tripLength: parseInt(e.target.value) || 1})}
                            />
                        </div>
                      </div>
                  </div>
              );
          case 1:
              return (
                  <div className="grid grid-cols-2 gap-3">
                      {['Weekend', 'Business', 'Beach', 'City break', 'Camping', 'Winter'].map((type) => (
                          <div 
                            key={type}
                            onClick={() => setFormData({...formData, tripType: type as TripType})}
                            className={`p-5 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2 text-center ${formData.tripType === type ? 'border-accent bg-accent/10 shadow-[0_4px_20px_rgba(255,107,107,0.15)] dark:bg-accent/20' : 'border-white/50 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-dark-card/70 hover:border-accent/30 hover:shadow-sm active:scale-95'}`}
                          >
                              <div className={`font-bold ${formData.tripType === type ? 'text-accent' : 'text-primary dark:text-cloud'}`}>{type}</div>
                          </div>
                      ))}
                  </div>
              );
          case 2:
               // MVP keep it simple
               return (
                  <div className="space-y-4">
                      <div className="flex items-center justify-between p-6 bg-white/70 backdrop-blur-md dark:bg-dark-card/70 border border-white/50 dark:border-white/10 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                          <span className="font-bold text-xl text-primary dark:text-cloud">Adults</span>
                          <div className="flex items-center gap-6">
                              <button 
                                onClick={() => {
                                    const t = [...formData.travelers!];
                                    if(t.length > 1) t.pop();
                                    setFormData({...formData, travelers: t});
                                }}
                                className="w-12 h-12 rounded-full bg-slate/5 dark:bg-white/5 flex items-center justify-center text-xl hover:bg-slate/10 active:scale-95 transition-all text-primary dark:text-cloud font-bold"
                              >-</button>
                              <span className="w-6 text-center text-2xl font-black text-primary dark:text-cloud">{formData.travelers?.length || 1}</span>
                              <button 
                                onClick={() => {
                                    setFormData({...formData, travelers: [...formData.travelers!, {id: uuidv4(), name: 'Traveler', type: 'adult'}]});
                                }}
                                className="w-12 h-12 rounded-full bg-slate/5 dark:bg-white/5 flex items-center justify-center text-xl hover:bg-slate/10 active:scale-95 transition-all text-primary dark:text-cloud font-bold"
                              >+</button>
                          </div>
                      </div>
                      {/* Sub-note for family feature upsell in future */}
                      <p className="text-sm font-medium text-slate dark:text-dark-text-secondary px-2 text-center mt-4 bg-slate/5 dark:bg-white/5 py-3 rounded-2xl">Family/Children planning is a premium feature.</p>
                  </div>
               );
          case 3:
              return (
                  <div className="space-y-3">
                      {['Personal item only', 'Carry-on', 'Checked luggage', 'Backpack'].map((type) => (
                          <div 
                            key={type}
                            onClick={() => setFormData({...formData, baggageType: type as BaggageType})}
                            className={`p-5 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex justify-between items-center ${formData.baggageType === type ? 'border-accent bg-accent/10 shadow-[0_4px_20px_rgba(255,107,107,0.15)] dark:bg-accent/20' : 'border-white/50 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-dark-card/70 hover:border-accent/30 hover:shadow-sm active:scale-95'}`}
                          >
                              <span className={`font-bold ${formData.baggageType === type ? 'text-accent' : 'text-primary dark:text-cloud'}`}>{type}</span>
                              {formData.baggageType === type && <Check size={20} strokeWidth={3} className="text-accent"/>}
                          </div>
                      ))}
                  </div>
              );
          case 4:
              return (
                  <div className="space-y-4">
                      {Object.keys(formData.preferences!).map((key) => (
                          <div key={key} className="flex items-center justify-between p-5 bg-white/70 backdrop-blur-md dark:bg-dark-card/70 border border-white/50 dark:border-white/10 rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all hover:border-slate/10 dark:hover:border-white/20">
                              <span className="font-bold text-lg capitalize text-primary dark:text-cloud">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                              <div className="relative inline-block w-12 h-7 rounded-full bg-slate/20 dark:bg-slate-700 cursor-pointer transition-colors" onClick={() => {
                                      const current = (formData.preferences as any)[key];
                                      setFormData({
                                          ...formData, 
                                          preferences: {...formData.preferences, [key]: !current} as any
                                      })
                                  }}>
                                  <div className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${ (formData.preferences as any)[key] ? 'translate-x-5 bg-accent' : ''}`}></div>
                              </div>
                          </div>
                      ))}
                  </div>
              )
      }
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-cloud pt-safe pb-safe dark:bg-dark-bg z-50 absolute inset-0 md:relative">
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-secondary rounded-full blur-[100px] opacity-60 pointer-events-none dark:opacity-5 z-0"></div>
      <div className="absolute bottom-[200px] right-[-50px] w-[200px] h-[200px] bg-sand rounded-full blur-[80px] opacity-40 pointer-events-none dark:opacity-5 z-0"></div>

      <header className="flex-none p-4 flex items-center justify-between relative z-10">
          <button onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)} className="p-3 rounded-full hover:bg-slate/10 active:scale-95 transition-all text-primary dark:text-cloud bg-white/50 shadow-sm backdrop-blur-md">
              <ArrowLeft size={24} strokeWidth={2.5} />
          </button>
          <div className="flex gap-2">
              {steps.map((_, i) => (
                  <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-accent shadow-[0_0_10px_rgba(255,107,107,0.5)]' : 'w-2 bg-slate/20 dark:bg-slate-800'}`} />
              ))}
          </div>
          <div className="w-12"></div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4 relative z-10">
          <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
              >
                  <h1 className="text-4xl font-black tracking-tight mb-10 text-primary dark:text-cloud">
                      {steps[step]}
                  </h1>
                  {renderStep()}
              </motion.div>
          </AnimatePresence>
      </div>

      <div className="flex-none p-6 pt-2 bg-gradient-to-t from-cloud via-cloud/90 to-transparent dark:from-dark-bg dark:via-dark-bg/90 relative z-10 pb-safe">
          <Button 
            fullWidth 
            size="lg" 
            onClick={handleNext}
            disabled={step === 0 && !formData.destination?.trim()}
            className="h-16 text-xl rounded-2xl shadow-xl shadow-accent/20 transition-all hover:shadow-accent/40 hover:scale-[1.02] active:scale-[0.98]"
          >
              {step === steps.length - 1 ? 'Generate my list' : 'Continue'}
          </Button>
      </div>
    </div>
  );
}
