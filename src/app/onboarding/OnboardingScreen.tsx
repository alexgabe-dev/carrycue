import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useAppStore } from '../../store/useAppStore';

import { CarryCueLogo } from '../../components/ui/CarryCueLogo';

const slides = [
  {
    icon: CarryCueLogo,
    title: 'Pack\nsmarter.',
    subtitle: 'CarryCue turns your trip details into a ready-to-use packing list.',
  },
  {
    icon: CheckCircle2,
    title: 'Forget\nless.',
    subtitle: 'Get smart cues for essentials, outfits, documents, tech, toiletries, and activity gear.',
  },
  {
    icon: RefreshCw,
    title: 'Reuse\nevery trip.',
    subtitle: 'Save your favorite lists and customize them whenever you travel.',
  },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const { setHasCompletedOnboarding } = useAppStore();
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      setHasCompletedOnboarding(true);
      navigate('/create', { replace: true });
    }
  };

  const Icon = slides[step].icon;

  return (
    <div className="flex h-[100dvh] w-full flex-col bg-cloud pt-safe pb-safe md:mx-auto md:max-w-md md:border-x md:border-slate/10 md:shadow-2xl dark:bg-dark-bg relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-20%] w-[60%] h-[50%] bg-secondary rounded-full blur-[100px] opacity-40 pointer-events-none dark:opacity-10 z-0"></div>

      <div className="flex flex-1 flex-col justify-center px-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 1.05 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 25 }}
            className="flex flex-col items-start"
          >
            <motion.div 
                initial={{ rotate: -15, scale: 0.5 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mb-10 flex h-24 w-24 items-center justify-center rounded-[32px] bg-white text-primary dark:bg-dark-card shadow-[0_20px_40px_rgba(0,0,0,0.06)] dark:text-cloud"
            >
              <Icon size={48} strokeWidth={1.5} />
            </motion.div>
            <h1 className="mb-6 text-6xl font-black tracking-tighter text-primary dark:text-dark-text leading-[1.05] whitespace-pre-line">
              {slides[step].title}
            </h1>
            <p className="text-xl font-medium text-slate/80 dark:text-dark-text-secondary leading-relaxed max-w-[300px]">
              {slides[step].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex-none p-6 relative z-10">
        <div className="mb-10 flex justify-center gap-2">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              className={`h-2.5 rounded-full transition-all duration-500 ease-out ${
                i === step ? 'w-8 bg-accent dark:bg-dark-accent shadow-[0_0_10px_rgba(255,107,107,0.4)]' : 'w-2.5 bg-slate/20 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
        <Button 
            fullWidth 
            size="lg" 
            onClick={handleNext}
            className="h-16 text-xl rounded-[20px] font-black shadow-lg shadow-accent/20"
        >
          {step === slides.length - 1 ? "Let's Go" : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
