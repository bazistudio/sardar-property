// app/properties/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { 
  Bed, 
  Bath, 
  Square, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Button from '@/components/Button';

interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  type: string;
  category: 'sale' | 'rent';
  details: {
    bedrooms: number;
    bathrooms: number;
    area: number;
    yearBuilt?: number;
    floors?: number;
    parking?: number;
  };
  amenities: string[];
  images: Array<{
    url: string;
    isPrimary: boolean;
  }>;
  owner: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
  };
  agent?: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
  };
  views: number;
  featured: boolean;
  status: string;
  createdAt: string;
}

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params.id as string;
  
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProperty();
  }, [propertyId]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/properties/${propertyId}`);
      const data = await response.json();
      
      if (data.success) {
        setProperty(data.data);
      } else {
        setError(data.message || 'Failed to fetch property');
      }
    } catch (err) {
      setError('Error loading property details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          property: propertyId,
          ...inquiryForm,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Inquiry submitted successfully! We will contact you soon.');
        setInquiryForm({ name: '', email: '', phone: '', message: '' });
      } else {
        alert(data.message || 'Failed to submit inquiry');
      }
    } catch (err) {
      alert('Error submitting inquiry');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: `Check out this property: ${property?.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const nextImage = () => {
    if (property?.images) {
      setCurrentImageIndex((prev) => 
        prev === property.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (property?.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? property.images.length - 1 : prev - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-gray-600">Loading property details...</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          {error || 'Property not found'}
        </h2>
        <Button href="/properties">Back to Properties</Button>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(property.price);

  const monthlyRent = property.category === 'rent' 
    ? formattedPrice 
    : new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(property.price / 240); // Approx monthly payment

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="text-sm text-gray-600">
            <a href="/" className="hover:text-primary">Home</a> &gt; 
            <a href="/properties" className="hover:text-primary ml-2">Properties</a> &gt; 
            <span className="ml-2 text-gray-900">{property.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative h-96 rounded-xl overflow-hidden mb-6">
              {property.images.length > 0 ? (
                <>
                  <Image
                    src={property.images[currentImageIndex].url}
                    alt={property.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full"
                      >
                        <ChevronRight size={24} />
                      </button>
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                        {property.images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">No images available</span>
                </div>
              )}
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {property.category === 'sale' ? 'For Sale' : 'For Rent'}
                </span>
                {property.featured && (
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                )}
                <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
                  {property.type}
                </span>
              </div>
              
              {/* Actions */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={handleShare}
                  className="bg-white/90 hover:bg-white p-2 rounded-full"
                >
                  <Share2 size={20} />
                </button>
                <button className="bg-white/90 hover:bg-white p-2 rounded-full">
                  <Heart size={20} />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            {property.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 ${
                      idx === currentImageIndex ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={`${property.title} - Image ${idx + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Property Details */}
            <div className="bg-white rounded-xl p-6 mb-6">
              <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
              
              <div className="flex items-center text-gray-600 mb-6">
                <MapPin size={20} className="mr-2" />
                <span>{property.location.address}, {property.location.city}, {property.location.state}</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  {formattedPrice}
                </div>
                {property.category === 'sale' && (
                  <p className="text-gray-600">
                    Estimated monthly payment: ~{monthlyRent}/month
                  </p>
                )}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Bed size={24} className="text-gray-400" />
                    <span className="text-xl font-bold">{property.details.bedrooms}</span>
                  </div>
                  <span className="text-sm text-gray-600">Bedrooms</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Bath size={24} className="text-gray-400" />
                    <span className="text-xl font-bold">{property.details.bathrooms}</span>
                  </div>
                  <span className="text-sm text-gray-600">Bathrooms</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Square size={24} className="text-gray-400" />
                    <span className="text-xl font-bold">{property.details.area.toLocaleString()}</span>
                  </div>
                  <span className="text-sm text-gray-600">Sq. Ft.</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Calendar size={24} className="text-gray-400" />
                    <span className="text-xl font-bold">{property.details.yearBuilt || 'N/A'}</span>
                  </div>
                  <span className="text-sm text-gray-600">Year Built</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-gray-700 whitespace-pre-line">{property.description}</p>
              </div>

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Details */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <h3 className="font-bold text-gray-600">Property Type</h3>
                    <p className="capitalize">{property.type}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-600">Status</h3>
                    <p className="capitalize">{property.status}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-600">Floors</h3>
                    <p>{property.details.floors || 'N/A'}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-600">Parking</h3>
                    <p>{property.details.parking || 'N/A'} spaces</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-600">Views</h3>
                    <p>{property.views.toLocaleString()}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-600">Listed On</h3>
                    <p>{new Date(property.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Inquiry */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  {property.owner.avatar ? (
                    <Image
                      src={property.owner.avatar}
                      alt={property.owner.name}
                      width={64}
                      height={64}
                      className="rounded-full"
                    />
                  ) : (
                    <User size={32} className="text-primary" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{property.owner.name}</h3>
                  <p className="text-gray-600">Property Owner</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {property.owner.phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-gray-400" />
                    <a href={`tel:${property.owner.phone}`} className="text-gray-700 hover:text-primary">
                      {property.owner.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Mail size={20} className="text-gray-400" />
                  <a href={`mailto:${property.owner.email}`} className="text-gray-700 hover:text-primary">
                    {property.owner.email}
                  </a>
                </div>
              </div>

              <Button 
                variant="primary" 
                fullWidth 
                className="mb-4"
                onClick={() => window.open(`tel:${property.owner.phone || ''}`, '_blank')}
              >
                <Phone size={20} className="mr-2" />
                Call Now
              </Button>
              
              <Button 
                variant="outline" 
                fullWidth
                onClick={() => window.open(`https://wa.me/${property.owner.phone?.replace('+', '') || ''}`, '_blank')}
              >
                WhatsApp
              </Button>
            </div>

            {/* Inquiry Form */}
            <div className="bg-white rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-6">Send Inquiry</h2>
              
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block mb-2 font-medium">Full Name *</label>
                  <input
                    type="text"
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({...inquiryForm, name: e.target.value})}
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your Name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Email *</label>
                  <input
                    type="email"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({...inquiryForm, email: e.target.value})}
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Phone *</label>
                  <input
                    type="tel"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({...inquiryForm, phone: e.target.value})}
                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Message *</label>
                  <textarea
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({...inquiryForm, message: e.target.value})}
                    className="w-full border rounded-lg px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="I'm interested in this property. Please contact me with more details."
                    required
                  />
                </div>
                
                <Button 
                  type="submit"
                  variant="secondary"
                  fullWidth
                  loading={submitting}
                >
                  Send Inquiry
                </Button>
              </form>
              
              <p className="text-sm text-gray-500 mt-4">
                By submitting this form, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">Location</h2>
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">{property.location.address}</p>
                  <p className="text-gray-600">{property.location.city}, {property.location.state}</p>
                  <Button variant="ghost" className="mt-2">
                    View on Map
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}