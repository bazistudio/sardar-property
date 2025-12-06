
import { Users, Home, TrendingUp, Award } from 'lucide-react';

export default function Stats() {
  const stats = [
    { icon: <Home />, value: "500+", label: "Properties Listed" },
    { icon: <Users />, value: "1,200+", label: "Happy Clients" },
    { icon: <TrendingUp />, value: "₹250Cr+", label: "Property Value" },
    { icon: <Award />, value: "15+", label: "Years Experience" },
  ];

  return (
    <div className="bg-light py-12 my-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold text-dark mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}