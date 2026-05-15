import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Copy, Plus, Filter, Minus, Trash2 } from 'lucide-react';
import { useTripStore } from '../../store/useTripStore';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';

export default function PackingListScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { trips, updateItem, updateTrip, addItem } = useTripStore();
    
    const trip = trips.find(t => t.id === id);
    const [hidePacked, setHidePacked] = useState(false);
    const [newItemName, setNewItemName] = useState('');

    if (!trip) return <div className="p-4 text-center mt-20">Trip not found</div>;

    const items = trip.checklistItems;
    const packedCount = items.filter(i => i.packed).length;
    const totalCount = items.length;
    const progress = totalCount === 0 ? 0 : Math.round((packedCount / totalCount) * 100);

    // Group items by category
    const grouped = items.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {} as Record<string, typeof items>);

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newItemName.trim()) return;
        
        addItem(trip.id, {
            id: uuidv4(),
            name: newItemName.trim(),
            category: 'Custom Items',
            quantity: 1,
            packed: false,
            importance: 'recommended',
            source: 'custom',
            createdAt: Date.now(),
            updatedAt: Date.now(),
        });
        setNewItemName('');
    }

    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [editTitle, setEditTitle] = useState(trip.name || trip.destination);

    const handleSaveTitle = () => {
        setIsEditingTitle(false);
        if (editTitle.trim() !== (trip.name || trip.destination)) {
            updateTrip(trip.id, { name: editTitle.trim() });
        }
    };

    return (
        <div className="flex h-full flex-col bg-cloud dark:bg-dark-bg absolute inset-0 md:relative z-40 overflow-hidden">
            <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-secondary rounded-full blur-[100px] opacity-60 pointer-events-none dark:opacity-5 z-0"></div>
            <div className="absolute bottom-[200px] right-[-50px] w-[200px] h-[200px] bg-sand rounded-full blur-[80px] opacity-40 pointer-events-none dark:opacity-5 z-0"></div>
            
            <header className="flex-none bg-white/50 dark:bg-dark-card/50 backdrop-blur-xl pt-safe sticky top-0 z-10 border-b border-white/50 dark:border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between p-4 pb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate/10 transition-colors">
                        <ChevronLeft size={28} />
                    </button>
                    <div className="flex gap-2">
                        <button 
                            className="p-2 rounded-full hover:bg-slate/10 text-slate transition-colors"
                            onClick={() => {
                                const newId = uuidv4();
                                useTripStore.getState().duplicateTrip(trip.id, newId);
                                navigate(`/trip/${newId}`);
                            }}
                            title="Duplicate Trip"
                        >
                            <Copy size={20} />
                        </button>
                        <button 
                            className="p-2 rounded-full hover:bg-red-50 hover:text-red-500 text-slate transition-colors"
                            onClick={() => {
                                useTripStore.getState().deleteTrip(trip.id);
                                navigate('/');
                            }}
                            title="Delete Trip"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                </div>
                <div className="px-6 pb-6">
                    {isEditingTitle ? (
                        <input 
                            type="text"
                            autoFocus
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            onBlur={handleSaveTitle}
                            onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
                            className="w-full bg-transparent text-3xl font-black leading-tight tracking-tight text-primary dark:text-cloud border-b-4 border-accent pb-1 focus:outline-none"
                        />
                    ) : (
                        <h1 
                            className="text-3xl font-black leading-tight tracking-tight cursor-pointer hover:opacity-80 transition-opacity text-primary dark:text-cloud"
                            onClick={() => setIsEditingTitle(true)}
                            title="Click to edit trip name"
                        >
                            {trip.name || trip.destination}
                        </h1>
                    )}
                    <div className="mt-6 flex items-center justify-between">
                        <span className="text-sm font-bold tracking-widest uppercase text-slate dark:text-dark-text-secondary">
                            <span className={progress === 100 ? 'text-mint' : ''}>{packedCount}</span> / {totalCount} packed
                        </span>
                        <span className={`text-sm font-black ${progress === 100 ? 'text-mint' : 'text-primary dark:text-cloud'}`}>{progress}%</span>
                    </div>
                    <div className="mt-2 w-full h-2 rounded-full bg-slate/10 dark:bg-white/5 overflow-hidden shadow-inner">
                        <div className={`h-full transition-all duration-500 ease-out ${progress === 100 ? 'bg-mint' : 'bg-accent'} relative`} style={{width: `${progress}%`}}>
                            <div className="absolute top-0 bottom-0 left-0 right-0 bg-white/20 w-full animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}></div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto pb-44">
                <div className="p-4 flex items-center justify-between border-b border-slate/5 dark:border-white/5 sticky top-0 z-10 bg-cloud/80 dark:bg-dark-bg/80 backdrop-blur-md">
                    <button 
                        onClick={() => setHidePacked(!hidePacked)}
                        className={`text-xs font-bold px-4 py-2 rounded-full transition-all tracking-wider uppercase ${hidePacked ? 'bg-primary text-cloud dark:bg-cloud dark:text-primary shadow-md' : 'bg-slate/10 dark:bg-white/5 text-slate dark:text-dark-text-secondary hover:bg-slate/20 dark:hover:bg-white/10'}`}
                    >
                        {hidePacked ? 'Showing Unpacked' : 'Hide Packed'}
                    </button>
                    <button className="text-slate p-2 hover:bg-slate/10 dark:hover:bg-white/5 rounded-full transition-colors hidden">
                        <Filter size={18} />
                    </button>
                </div>

                <div className="p-4 space-y-8">
                    <AnimatePresence>
                    {Object.entries(grouped).map(([category, catItems]) => {
                        const visibleItems = catItems.filter(i => !hidePacked || !i.packed);
                        if(visibleItems.length === 0) return null;

                        return (
                            <motion.div 
                                key={category}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <div className="mb-3 flex items-center justify-between px-1">
                                    <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest">{category}</h3>
                                    <span className="text-[11px] font-black uppercase tracking-widest text-slate/50 dark:text-dark-text-secondary/60">
                                        {catItems.filter(item => item.packed).length}/{catItems.length}
                                    </span>
                                </div>
                                <motion.div className="space-y-2" layout>
                                    <AnimatePresence>
                                    {visibleItems.map(item => (
                                        <motion.div 
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95, height: 0, marginBottom: 0 }}
                                            onClick={() => updateItem(trip.id, item.id, { packed: !item.packed })}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    updateItem(trip.id, item.id, { packed: !item.packed });
                                                }
                                            }}
                                            role="checkbox"
                                            aria-checked={item.packed}
                                            tabIndex={0}
                                            className={`group rounded-2xl border p-3.5 shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-accent/15 ${item.packed ? 'bg-white/50 dark:bg-white/[0.03] opacity-60 border-transparent' : 'bg-white dark:bg-dark-card border-white/70 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-slate/10 dark:hover:border-white/10'}`}
                                        >
                                            <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3">
                                                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${item.packed ? 'bg-mint text-white shadow-[0_0_15px_rgba(46,213,115,0.4)]' : 'border-2 border-slate/25 dark:border-white/20 bg-slate/5 dark:bg-white/5'}`}>
                                                    <AnimatePresence>
                                                        {item.packed && (
                                                            <motion.svg 
                                                                initial={{ scale: 0 }} 
                                                                animate={{ scale: 1 }} 
                                                                exit={{ scale: 0 }}
                                                                className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                                                            >
                                                                <polyline points="20 6 9 17 4 12"></polyline>
                                                            </motion.svg>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                                <div className="min-w-0 py-1">
                                                    <span className={`block text-base font-black leading-snug transition-all duration-300 ${item.packed ? 'line-through text-slate dark:text-dark-text-secondary' : 'text-primary dark:text-cloud'}`}>{item.name}</span>
                                                    {item.note && (
                                                        <span className="mt-1 block text-sm font-medium leading-snug text-slate/70 dark:text-dark-text-secondary/75">
                                                            {item.note}
                                                        </span>
                                                    )}
                                                </div>
                                                
                                                <div className="flex shrink-0 items-center gap-2" onClick={e => e.stopPropagation()}>
                                                    <div className="flex h-10 items-center rounded-full bg-slate/10 dark:bg-white/5 p-1">
                                                        <button 
                                                            disabled={item.quantity <= 1}
                                                            onClick={() => updateItem(trip.id, item.id, { quantity: item.quantity - 1 })}
                                                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white hover:shadow-sm dark:hover:bg-white/10 disabled:opacity-30 transition-all text-slate"
                                                            aria-label={`Decrease ${item.name} quantity`}
                                                        >
                                                            <Minus size={16} strokeWidth={2.5} />
                                                        </button>
                                                        <span className="w-7 text-center text-sm font-black tabular-nums text-primary dark:text-cloud">{item.quantity}</span>
                                                        <button 
                                                            onClick={() => updateItem(trip.id, item.id, { quantity: item.quantity + 1 })}
                                                            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white hover:shadow-sm dark:hover:bg-white/10 transition-all text-slate"
                                                            aria-label={`Increase ${item.name} quantity`}
                                                        >
                                                            <Plus size={16} strokeWidth={2.5} />
                                                        </button>
                                                    </div>
                                                    
                                                    <button 
                                                        onClick={() => {
                                                            useTripStore.getState().deleteItem(trip.id, item.id);
                                                        }}
                                                        className="flex h-10 w-10 items-center justify-center rounded-full text-slate/40 hover:text-red-500 hover:bg-red-50 dark:hover:bg-white/10 transition-all"
                                                        aria-label={`Delete ${item.name}`}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        )
                    })}
                    </AnimatePresence>
                </div>
            </div>

            <div className="absolute bottom-8 left-0 right-0 p-4 pb-safe bg-gradient-to-t from-cloud via-cloud/95 to-transparent dark:from-dark-bg dark:via-dark-bg/95 pointer-events-none">
                <form onSubmit={handleAddItem} className="relative max-w-sm mx-auto pointer-events-auto">
                    <input 
                        type="text"
                        placeholder="Add temporary item..."
                        value={newItemName}
                        onChange={e => setNewItemName(e.target.value)}
                        className="w-full pl-5 pr-14 py-4 rounded-2xl bg-white/95 backdrop-blur-md dark:bg-dark-card/95 shadow-xl border border-white/70 dark:border-white/10 focus:outline-none focus:ring-4 focus:ring-accent/10 font-medium text-base placeholder:font-normal placeholder:text-slate/45 text-primary dark:text-cloud transition-all"
                    />
                    <button 
                        type="submit"
                        disabled={!newItemName.trim()}
                        className="absolute right-2 top-2 bottom-2 aspect-square rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent/90 disabled:opacity-50 transition-all font-bold shadow-md shadow-accent/20"
                    >
                        <Plus size={24} />
                    </button>
                </form>
            </div>
        </div>
    );
}
