import { Trip, PackingItem } from '../../types';
import { v4 as uuidv4 } from 'uuid';

export function generatePackingList(trip: Omit<Trip, 'id' | 'createdAt' | 'updatedAt' | 'checklistItems'>): PackingItem[] {
  let items: Omit<PackingItem, 'id' | 'packed' | 'createdAt' | 'updatedAt'>[] = [];

  const add = (name: string, category: string, quantity: number, importance: 'essential' | 'recommended' | 'optional' = 'recommended', note?: string) => {
    const existing = items.find(i => i.name === name);
    if (existing) {
        existing.quantity = Math.max(existing.quantity, quantity);
    } else {
        items.push({ name, category, quantity, importance, source: 'generated', note });
    }
  };

  const days = Math.min(Math.max(trip.tripLength, 1), 30);
  const isMinimal = trip.packingStyle === 'Minimal';
  const mult = isMinimal ? 0.7 : trip.packingStyle === 'Full' ? 1.3 : 1;
  const isCold = trip.tripType === 'Winter';
  
  // Base clothing calculation
  const tops = Math.max(1, Math.ceil(days * mult));
  const bottoms = Math.max(1, Math.ceil((days / 2) * mult));
  const underwear = Math.max(2, Math.ceil((days + 1) * mult));
  const socks = Math.max(2, Math.ceil(days * mult));
  const sleepwear = Math.max(1, Math.ceil((days / 4) * mult));

  // Universal essentials
  add('Wallet / Cards', 'Essentials', 1, 'essential');
  add('ID / Driver License', 'Essentials', 1, 'essential');
  add('House keys', 'Essentials', 1, 'essential');
  add('Phone', 'Tech', 1, 'essential');
  add('Phone charger', 'Tech', 1, 'essential');

  // Clothing
  add('Tops / Shirts', 'Clothing', tops, 'essential');
  add('Pants / Shorts', 'Clothing', bottoms, 'essential');
  add('Underwear', 'Clothing', underwear, 'essential');
  add('Socks', 'Clothing', socks, 'essential');
  add('Sleepwear', 'Clothing', sleepwear, 'essential');
  
  if (isCold) {
    add('Warm Jacket', 'Clothing', 1, 'essential');
    add('Sweaters / Hoodies', 'Clothing', Math.max(1, Math.ceil((days/3)*mult)), 'essential');
    add('Gloves', 'Clothing', 1, 'essential');
    add('Winter Hat', 'Clothing', 1, 'essential');
  } else {
    add('Light Jacket / Hoodie', 'Clothing', 1, 'recommended');
  }

  // Type-specific
  if (trip.tripType === 'Business') {
    add('Business outfits', 'Clothing', Math.max(1, days - 1), 'essential');
    add('Formal shoes', 'Clothing', 1, 'essential');
    add('Laptop', 'Tech', 1, 'essential');
    add('Laptop charger', 'Tech', 1, 'essential');
    add('Business cards', 'Essentials', 1, 'optional');
  } else if (trip.tripType === 'Beach') {
    add('Swimwear', 'Clothing', Math.max(1, Math.ceil(days/3)), 'essential');
    add('Sunscreen', 'Toiletries', 1, 'essential');
    add('Sunglasses', 'Essentials', 1, 'essential');
    add('Flip-flops', 'Clothing', 1, 'essential');
    add('Beach towel', 'Essentials', 1, 'recommended');
  } else if (trip.tripType === 'Camping') {
    add('Tent', 'Activity Gear', 1, 'essential');
    add('Sleeping bag', 'Activity Gear', 1, 'essential');
    add('Sleeping pad', 'Activity Gear', 1, 'recommended');
    add('Headlamp / Flashlight', 'Activity Gear', 1, 'essential');
    add('First aid kit', 'Essentials', 1, 'essential');
    add('Water bottle', 'Essentials', 1, 'essential');
    add('Layers (Thermals)', 'Clothing', 2, 'essential');
    add('Hiking boots', 'Clothing', 1, 'essential');
  }

  // Preferences
  if (trip.preferences.toiletries) {
    add('Toothbrush', 'Toiletries', 1, 'essential');
    add('Toothpaste', 'Toiletries', 1, 'essential');
    add('Deodorant', 'Toiletries', 1, 'essential');
    add('Shower gel / Soap', 'Toiletries', 1, 'recommended');
    add('Shampoo', 'Toiletries', 1, 'recommended');
  }
  if (trip.preferences.tech) {
    add('Power bank', 'Tech', 1, 'recommended');
    add('Headphones', 'Tech', 1, 'essential');
  }
  if (trip.preferences.documents) {
    add('Passport', 'Documents', 1, 'essential');
    add('Travel insurance info', 'Documents', 1, 'recommended');
    add('Booking confirmations', 'Documents', 1, 'recommended');
  }
  if (trip.preferences.medicine) {
    add('Personal essentials (Rx)', 'Essentials', 1, 'essential');
    add('Pain relievers', 'Essentials', 1, 'recommended');
  }

  // Baggage limits (if minimal packing and just personal item)
  if (trip.baggageType === 'Personal item only') {
     // Overrides
     items = items.map(i => {
         if (i.category === 'Clothing' && i.quantity > 5) i.quantity = 5; // Strict cap
         return i;
     });
  }

  // Format into final packing items
  const now = Date.now();
  return items.map(i => ({
    ...i,
    id: uuidv4(),
    packed: false,
    createdAt: now,
    updatedAt: now,
  }));
}
