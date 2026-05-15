import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trip, PackingItem } from '../types';

interface TripStore {
  trips: Trip[];
  addTrip: (trip: Trip) => void;
  updateTrip: (id: string, tripInfo: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;
  updateItem: (tripId: string, itemId: string, itemPatch: Partial<PackingItem>) => void;
  addItem: (tripId: string, item: PackingItem) => void;
  deleteItem: (tripId: string, itemId: string) => void;
  duplicateTrip: (id: string, newId: string) => void;
}

export const useTripStore = create<TripStore>()(
  persist(
    (set) => ({
      trips: [],
      addTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips] })),
      updateTrip: (id, tripInfo) =>
        set((state) => ({
          trips: state.trips.map((t) => (t.id === id ? { ...t, ...tripInfo, updatedAt: Date.now() } : t)),
        })),
      deleteTrip: (id) => set((state) => ({ trips: state.trips.filter((t) => t.id !== id) })),
      updateItem: (tripId, itemId, itemPatch) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            return {
              ...t,
              updatedAt: Date.now(),
              checklistItems: t.checklistItems.map((item) =>
                item.id === itemId ? { ...item, ...itemPatch, updatedAt: Date.now() } : item
              ),
            };
          }),
        })),
      addItem: (tripId, item) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            return {
              ...t,
              updatedAt: Date.now(),
              checklistItems: [...t.checklistItems, item],
            };
          }),
        })),
      deleteItem: (tripId, itemId) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            return {
              ...t,
              updatedAt: Date.now(),
              checklistItems: t.checklistItems.filter((i) => i.id !== itemId),
            };
          }),
        })),
      duplicateTrip: (id, newId) =>
        set((state) => {
          const tripToClone = state.trips.find((t) => t.id === id);
          if (!tripToClone) return state;
          const clonedTrip: Trip = {
            ...tripToClone,
            id: newId,
            name: `${tripToClone.name || tripToClone.destination} (Copy)`,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            checklistItems: tripToClone.checklistItems.map(i => ({...i, packed: false, packedAt: undefined}))
          };
          return { trips: [clonedTrip, ...state.trips] };
        }),
    }),
    {
      name: 'carrycue-trips-storage',
    }
  )
);
