


import { Search } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search properties by location, price, or keyword..."
            className="w-full pl-10 pr-4 py-3 border rounded-lg"
          />
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary/90">
          Search
        </button>
      </div>
      <div className="flex gap-4 mt-4 justify-center">
        <select className="border rounded px-3 py-2">
          <option>Property Type</option>
          <option>Residential</option>
          <option>Commercial</option>
          <option>Plot</option>
        </select>
        <select className="border rounded px-3 py-2">
          <option>Price Range</option>
          <option>Under ₹50L</option>
          <option>₹50L - ₹1Cr</option>
          <option>₹1Cr - ₹2Cr</option>
          <option>Above ₹2Cr</option>
        </select>
        <select className="border rounded px-3 py-2">
          <option>Bedrooms</option>
          <option>1 BHK</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>4+ BHK</option>
        </select>
      </div>
    </div>
  );
}