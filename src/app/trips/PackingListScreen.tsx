import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, MoreVertical, Plus, Filter, Share, Minus, Trash2 } from 'lucide-react';
import { useTripStore } from '../../store/useTripStore';
import { Button } from '../../components/ui/Button';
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
            
            <header className="flex-none bg-white/40 dark:bg-dark-card/40 backdrop-blur-xl pt-safe sticky top-0 z-10 border-b border-white/50 dark:border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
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
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        </button>
                        <button 
                            className="p-2 rounded-full hover:bg-red-50 hover:text-red-500 text-slate transition-colors"
                            onClick={() => {
                                useTripStore.getState().deleteTrip(trip.id);
                                navigate('/');
                            }}
                            title="Delete Trip"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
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
                            className="text-4xl font-black tracking-tight bg-transparent focus:outline-none w-full text-primary dark:text-cloud border-b-4 border-accent pb-1"
                        />
                    ) : (
                        <h1 
                            className="text-4xl font-black tracking-tight cursor-pointer hover:opacity-80 transition-opacity text-primary dark:text-cloud"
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

            <div className="flex-1 overflow-y-auto pb-32">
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

                <div className="p-4 space-y-6">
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
                                <h3 className="text-[12px] font-black text-slate dark:text-dark-text-secondary uppercase tracking-widest pl-2 mb-4">{category}</h3>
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
                                            className={`flex flex-col p-4 rounded-[20px] shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.98] ${item.packed ? 'bg-slate/5 dark:bg-white/5 opacity-50 border border-transparent' : 'bg-white dark:bg-dark-card border border-white/50 dark:border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-slate/10 dark:hover:border-white/10'}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${item.packed ? 'bg-mint text-white shadow-[0_0_15px_rgba(46,213,115,0.4)]' : 'border-2 border-slate/20 dark:border-white/20'}`}>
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
                                                <div className="flex-1 overflow-hidden">
                                                    <span className={`font-bold text-lg block truncate transition-all duration-300 ${item.packed ? 'line-through text-slate dark:text-dark-text-secondary' : 'text-primary dark:text-cloud'}`}>{item.name}</span>
                                                </div>
                                                
                                                {/* Controls */}
                                                <div className="flex items-center gap-1 shrink-0 bg-slate/5 dark:bg-white/5 p-1 rounded-full opacity-80 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                                                    <div className="flex items-center rounded-full">
                                                        <button 
                                                            disabled={item.quantity <= 1}
                                                            onClick={() => updateItem(trip.id, item.id, { quantity: item.quantity - 1 })}
                                                            className="p-1.5 rounded-full hover:bg-white hover:shadow-sm dark:hover:bg-white/10 disabled:opacity-30 transition-all text-slate"
                                                        >
                                                            <Minus size={16} strokeWidth={2.5} />
                                                        </button>
                                                        <span className="w-8 text-center text-sm font-black text-primary dark:text-cloud">{item.quantity}</span>
                                                        <button 
                                                            onClick={() => updateItem(trip.id, item.id, { quantity: item.quantity + 1 })}
                                                            className="p-1.5 rounded-full hover:bg-white hover:shadow-sm dark:hover:bg-white/10 transition-all text-slate"
                                                        >
                                                            <Plus size={16} strokeWidth={2.5} />
                                                        </button>
                                                    </div>
                                                    
                                                    <button 
                                                        onClick={() => {
                                                            useTripStore.getState().deleteItem(trip.id, item.id);
                                                        }}
                                                        className="p-2 ml-1 rounded-full text-slate/30 hover:text-red-500 hover:bg-white dark:hover:bg-white/10 transition-all"
                                                    >
                                                        <Trash2 size={18} />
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

            <div className="absolute bottom-[80px] left-0 right-0 p-4 pb-safe bg-gradient-to-t from-cloud via-cloud/90 to-transparent dark:from-dark-bg dark:via-dark-bg/90 pointer-events-none">
                <form onSubmit={handleAddItem} className="relative max-w-sm mx-auto pointer-events-auto">
                    <input 
                        type="text"
                        placeholder="Add temporary item..."
                        value={newItemName}
                        onChange={e => setNewItemName(e.target.value)}
                        className="w-full pl-6 pr-14 py-4 rounded-2xl bg-white/90 backdrop-blur-md dark:bg-dark-card/90 shadow-xl border border-white/50 dark:border-white/10 focus:outline-none focus:ring-4 focus:ring-accent/10 font-medium text-lg placeholder:font-normal placeholder:text-slate/40 text-primary dark:text-cloud transition-all"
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
