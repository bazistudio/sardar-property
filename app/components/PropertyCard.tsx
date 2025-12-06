// components/PropertyCard.tsx - FIXED VERSION
import { Bed, Bath, Square, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface PropertyCardProps {
  _id?: string;
  id?: string;
  title: string;
  location: {
    address: string;
    city: string;
    state: string;
  };
  price: number;
  details?: {
    bedrooms: number;
    bathrooms: number;
    area: number;
  };
  images?: Array<{
    url: string;
    isPrimary: boolean;
  }>;
  category?: 'sale' | 'rent';
  type?: string;
  // For demo/mock data
  beds?: number;
  baths?: number;
  area?: number;
}

export default function PropertyCard({ 
  _id,
  id,
  title, 
  location, 
  price, 
  details, 
  images,
  category,
  type,
  // Demo props
  beds,
  baths,
  area
}: PropertyCardProps) {
  
  // Use correct ID
  const propertyId = _id || id;
  
  // Format price
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
  
  // Get image URL safely
  const getImageUrl = () => {
    if (images && images.length > 0) {
      const primary = images.find(img => img.isPrimary);
      return primary?.url || images[0]?.url;
    }
    // Fallback Unsplash images based on property type
    const fallbackImages = {
      villa: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop',
      apartment: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop',
      residential: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop',
      commercial: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop',
      plot: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop',
      office: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop',
    };
    return fallbackImages[type as keyof typeof fallbackImages] || fallbackImages.residential;
  };
  
  // Get details safely
  const getDetails = () => {
    if (details) return details;
    return {
      bedrooms: beds || 3,
      bathrooms: baths || 2,
      area: area || 1500,
    };
  };
  
  const propertyDetails = getDetails();
  const imageUrl = getImageUrl();
  const propertyType = type || 'residential';
  const propertyCategory = category || 'sale';
  const propertyLocation = location || { address: 'Location not specified', city: '', state: '' };

  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group bg-white">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized // For external images
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
            {propertyCategory === 'sale' ? 'For Sale' : 'For Rent'}
          </span>
          <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
            {propertyType}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-1 line-clamp-1">{title}</h3>
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="line-clamp-1">
            {propertyLocation.address ? `${propertyLocation.address}, ${propertyLocation.city}` : propertyLocation.city}
          </span>
        </div>
        <p className="text-primary font-bold text-xl mb-4">{formattedPrice}</p>
        
        <div className="flex justify-between border-t pt-4 text-gray-600">
          <div className="flex items-center gap-1">
            <Bed size={18} className="text-gray-400" />
            <span className="text-sm">{propertyDetails.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={18} className="text-gray-400" />
            <span className="text-sm">{propertyDetails.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={18} className="text-gray-400" />
            <span className="text-sm">{propertyDetails.area.toLocaleString()} sqft</span>
          </div>
        </div>
        
        <Link
          href={propertyId ? `/properties/${propertyId}` : '#'}
          className="block w-full mt-4 bg-secondary text-white py-2.5 rounded-lg font-bold hover:bg-secondary/90 flex items-center justify-center gap-2 text-center"
        >
          <Eye size={18} />
          View Details
        </Link>
      </div>
    </div>
  );
}