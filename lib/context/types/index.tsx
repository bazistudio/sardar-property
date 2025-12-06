// lib/types/index.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  phone?: string;
  createdAt: Date;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'residential' | 'commercial' | 'plot';
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  status: 'available' | 'sold' | 'rented';
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}