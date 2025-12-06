// app/page.tsx - FIXED Home Page
import PropertyCard from './components/PropertyCard';
import SearchBar from './components/SearchBar';
import Stats from './components/Stats';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const featuredProperties = [
    {
      id: '1',
      title: "Luxury Villa with Pool",
      location: {
        address: "South City",
        city: "Mumbai",
        state: "Maharashtra"
      },
      price: 25000000,
      beds: 4,
      baths: 3,
      area: 3500,
      type: "villa",
      category: "sale",
      images: [{
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop",
        isPrimary: true
      }]
    },
    {
      id: '2',
      title: "Modern 3BHK Apartment",
      location: {
        address: "Central Delhi",
        city: "Delhi",
        state: "Delhi"
      },
      price: 18000000,
      beds: 3,
      baths: 2,
      area: 2200,
      type: "apartment",
      category: "sale",
      images: [{
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop",
        isPrimary: true
      }]
    },
    {
      id: '3',
      title: "Commercial Office Space",
      location: {
        address: "Business District",
        city: "Bangalore",
        state: "Karnataka"
      },
      price: 42000000,
      beds: 0,
      baths: 4,
      area: 5000,
      type: "commercial",
      category: "sale",
      images: [{
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop",
        isPrimary: true
      }]
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Find Your Dream Property</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            AI-powered platform connecting buyers, sellers, and agents with intelligent property solutions.
          </p>
          <SearchBar />
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold">Featured Properties</h2>
            <Link href="/properties" className="flex items-center gap-2 text-primary font-bold">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard 
                key={property.id}
                id={property.id}
                title={property.title}
                location={property.location}
                price={property.price}
                beds={property.beds}
                baths={property.baths}
                area={property.area}
                type={property.type}
                category={property.category}
                images={property.images}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Property Business?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join the digital revolution with AI-powered property management, analytics, and lead generation.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/auth" 
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-primary/90"
            >
              Get Started Free
            </Link>
            <Link 
              href="/dashboard" 
              className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-bold text-lg hover:bg-primary/10"
            >
              View Demo Dashboard
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}