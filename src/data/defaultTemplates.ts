import { Template, PackingItem } from '../types';

export const defaultTemplates: Template[] = [
  {
    id: 'tpl_weekend',
    name: 'Weekend Carry-on',
    description: 'Quick 2-day getaway with minimal baggage.',
    tripType: 'Weekend',
    isDefault: true,
    isPremium: false,
    createdAt: Date.now(),
    items: [
      { name: 'Casual shirts', category: 'Clothing', quantity: 2, importance: 'essential', source: 'generated' },
      { name: 'Pants/Shorts', category: 'Clothing', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Underwear', category: 'Clothing', quantity: 3, importance: 'essential', source: 'generated' },
      { name: 'Socks', category: 'Clothing', quantity: 3, importance: 'essential', source: 'generated' },
      { name: 'Sleepwear', category: 'Clothing', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Toothbrush', category: 'Toiletries', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Toothpaste', category: 'Toiletries', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Deodorant', category: 'Toiletries', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Phone charger', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Wallet / Cards', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'ID / Passport', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
    ]
  },
  {
    id: 'tpl_business',
    name: 'Business Trip',
    description: 'Corporate travel focusing on work essentials and meeting attire.',
    tripType: 'Business',
    isDefault: true,
    isPremium: false,
    createdAt: Date.now(),
    items: [
      { name: 'Laptop', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Laptop charger', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Business attire', category: 'Clothing', quantity: 2, importance: 'essential', source: 'generated' },
      { name: 'Casual clothing', category: 'Clothing', quantity: 1, importance: 'recommended', source: 'generated' },
      { name: 'Business shoes', category: 'Clothing', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Notebook / Pen', category: 'Essentials', quantity: 1, importance: 'recommended', source: 'generated' },
      { name: 'Wallet / Cards', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'ID / Passport', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Toiletry kit', category: 'Toiletries', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Phone charger', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
      { name: 'Headphones', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
    ]
  },
  {
    id: 'tpl_beach',
    name: 'Beach Holiday',
    description: 'Sun, sand, and sea. Pack light and breezy.',
    tripType: 'Beach',
    isDefault: true,
    isPremium: false,
    createdAt: Date.now(),
    items: [
        { name: 'Swimwear', category: 'Clothing', quantity: 2, importance: 'essential', source: 'generated' },
        { name: 'Sunscreen', category: 'Toiletries', quantity: 1, importance: 'essential', source: 'generated' },
        { name: 'Sunglasses', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
        { name: 'Beach towel', category: 'Essentials', quantity: 1, importance: 'recommended', source: 'generated' },
        { name: 'Flip-flops', category: 'Clothing', quantity: 1, importance: 'essential', source: 'generated' },
        { name: 'Hat', category: 'Clothing', quantity: 1, importance: 'recommended', source: 'generated' },
        { name: 'Light tops', category: 'Clothing', quantity: 3, importance: 'essential', source: 'generated' },
        { name: 'Shorts', category: 'Clothing', quantity: 2, importance: 'essential', source: 'generated' },
        { name: 'Underwear', category: 'Clothing', quantity: 4, importance: 'essential', source: 'generated' },
        { name: 'Wallet / Cards', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
        { name: 'ID / Passport', category: 'Essentials', quantity: 1, importance: 'essential', source: 'generated' },
        { name: 'Phone charger', category: 'Tech', quantity: 1, importance: 'essential', source: 'generated' },
    ]
  }
];
