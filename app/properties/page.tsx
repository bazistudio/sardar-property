// app/properties/page.tsx - FIXED
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';

export default function PropertiesPage() {
  const allProperties = [
    {
      id: '1',
      title: "Luxury Villa",
      location: { address: "123 Luxury Lane", city: "Mumbai", state: "Maharashtra" },
      price: 25000000,
      beds: 4,
      baths: 3,
      area: 3500,
      type: "villa",
      category: "sale"
    },
    {
      id: '2',
      title: "3BHK Apartment",
      location: { address: "456 Central Ave", city: "Delhi", state: "Delhi" },
      price: 18000000,
      beds: 3,
      baths: 2,
      area: 2200,
      type: "apartment",
      category: "sale"
    },
    {
      id: '3',
      title: "Office Space",
      location: { address: "789 Business St", city: "Bangalore", state: "Karnataka" },
      price: 42000000,
      beds: 0,
      baths: 4,
      area: 5000,
      type: "commercial",
      category: "sale"
    },
    {
      id: '4',
      title: "2BHK Flat",
      location: { address: "101 Pune Rd", city: "Pune", state: "Maharashtra" },
      price: 8500000,
      beds: 2,
      baths: 2,
      area: 1200,
      type: "apartment",
      category: "sale"
    },
    {
      id: '5',
      title: "Plot Land",
      location: { address: "202 Hyderabad", city: "Hyderabad", state: "Telangana" },
      price: 12000000,
      beds: 0,
      baths: 0,
      area: 2400,
      type: "plot",
      category: "sale"
    },
    {
      id: '6',
      title: "Penthouse",
      location: { address: "303 Chennai", city: "Chennai", state: "Tamil Nadu" },
      price: 35000000,
      beds: 5,
      baths: 4,
      area: 4500,
      type: "apartment",
      category: "sale"
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">Browse Properties</h1>
      <p className="text-gray-600 mb-8">Find your perfect property from our extensive listings</p>
      
      <div className="mb-10">
        <SearchBar />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProperties.map((property) => (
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
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-12">
        <div className="flex gap-2">
          <button className="px-4 py-2 border rounded hover:bg-gray-50">Previous</button>
          <button className="px-4 py-2 bg-primary text-white rounded">1</button>
          <button className="px-4 py-2 border rounded hover:bg-gray-50">2</button>
          <button className="px-4 py-2 border rounded hover:bg-gray-50">3</button>
          <button className="px-4 py-2 border rounded hover:bg-gray-50">Next</button>
        </div>
      </div>
    </div>
  );
}