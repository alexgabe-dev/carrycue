import React, { useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, LayoutTemplate, Sparkles, Settings } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function AppLayout() {
  const { hasCompletedOnboarding, theme } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!hasCompletedOnboarding && location.pathname !== '/onboarding') {
      navigate('/onboarding', { replace: true });
    }
  }, [hasCompletedOnboarding, navigate, location]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  if (!hasCompletedOnboarding) {
    return <Outlet />;
  }

  const isModalOpen = location.pathname.includes('/create') || location.pathname.includes('/trip/');

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-cloud dark:bg-dark-bg md:mx-auto md:max-w-md md:border-x md:border-slate/10 md:shadow-2xl relative select-none">
      {/* Background Decorative Gradients */}
      <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-secondary rounded-full blur-[100px] opacity-50 pointer-events-none dark:opacity-5 z-0"></div>
      <div className="absolute bottom-[50px] left-[-100px] w-[300px] h-[300px] bg-sand rounded-full blur-[90px] opacity-40 pointer-events-none dark:opacity-5 z-0"></div>

      <main className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 w-full">
         <Outlet />
      </main>

      {!isModalOpen && (
        <nav className="flex-none border-t border-white/50 bg-white/60 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-2 pb-safe backdrop-blur-2xl dark:border-white/10 dark:bg-dark-card/60 z-20">
          <ul className="flex items-center justify-between gap-1 max-w-sm mx-auto">
            <NavItem to="/" icon={<Briefcase />} label="Trips" />
            <NavItem to="/templates" icon={<LayoutTemplate />} label="Templts" />
            <NavItem to="/pro" icon={<Sparkles />} label="Pro" />
            <NavItem to="/settings" icon={<Settings />} label="Settings" />
          </ul>
        </nav>
      )}
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <li className="flex-1">
      <NavLink
        to={to}
        className={({ isActive }) =>
          cn(
            'flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2.5 text-[10px] font-black uppercase tracking-widest transition-all duration-300 relative group overflow-hidden active:scale-[0.95]',
            isActive
              ? 'text-accent dark:text-dark-accent bg-accent/5 dark:bg-accent/10'
              : 'text-slate/60 hover:text-primary dark:text-slate hover:bg-slate/5 dark:hover:bg-white/5 dark:hover:text-cloud'
          )
        }
      >
        {({ isActive }) => (
            <>
                <motion.div
                    animate={{ y: isActive ? -2 : 0, scale: isActive ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                    {React.cloneElement(icon as React.ReactElement, { 
                        className: cn('h-6 w-6 transition-all', isActive ? 'drop-shadow-md stroke-[2.5px]' : 'stroke-2') 
                    })}
                </motion.div>
                <motion.span
                    animate={{ opacity: isActive ? 1 : 0.8 }}
                >
                    {label}
                </motion.span>
                {isActive && (
                    <motion.div 
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-accent rounded-t-full shadow-[0_-2px_10px_rgba(255,107,107,0.5)]"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                )}
            </>
        )}
      </NavLink>
    </li>
  );
}
