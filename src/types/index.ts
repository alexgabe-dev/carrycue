export type TripType = 'Weekend' | 'Business' | 'Beach' | 'City break' | 'Camping' | 'Road trip' | 'Family' | 'Digital nomad' | 'Winter' | 'Hiking' | 'Festival' | 'Cruise' | 'Custom';
export type BaggageType = 'Personal item only' | 'Carry-on' | 'Checked luggage' | 'Backpack' | 'Car trunk' | 'Multiple bags';
export type PackingStyle = 'Minimal' | 'Balanced' | 'Full';

export interface Traveler {
  id: string;
  name: string;
  type: 'adult' | 'child' | 'baby' | 'pet';
  color?: string;
}

export interface PackingItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  packed: boolean;
  note?: string;
  importance: 'essential' | 'recommended' | 'optional';
  travelerId?: string;
  bagId?: string;
  source: 'generated' | 'custom';
  createdAt: number;
  updatedAt: number;
}

export interface TripPreferences {
  laundry: boolean;
  tech: boolean;
  toiletries: boolean;
  documents: boolean;
  medicine: boolean;
  activityGear: boolean;
  weatherExtras: boolean;
}

export interface Trip {
  id: string;
  name?: string;
  destination: string;
  startDate: number;
  endDate: number;
  tripLength: number;
  tripType: TripType;
  travelers: Traveler[];
  baggageType: BaggageType;
  packingStyle: PackingStyle;
  preferences: TripPreferences;
  createdAt: number;
  updatedAt: number;
  checklistItems: PackingItem[];
  templateId?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  tripType: TripType;
  items: Omit<PackingItem, 'id' | 'packed' | 'createdAt' | 'updatedAt'>[];
  isDefault: boolean;
  isPremium: boolean;
  createdAt: number;
}

export interface Bag {
  id: string;
  name: string;
  type: string;
  color?: string;
}
