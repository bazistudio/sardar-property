
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="logo-font text-2xl font-bold mb-4">Sardar Property</h3>
            <p className="text-gray-300">Transforming traditional property business into digital AI-powered platform.</p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white">Home</a></li>
              <li><a href="/properties" className="text-gray-300 hover:text-white">Properties</a></li>
              <li><a href="/dashboard" className="text-gray-300 hover:text-white">Dashboard</a></li>
              <li><a href="/auth" className="text-gray-300 hover:text-white">Login</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">Property Buying</li>
              <li className="text-gray-300">Property Selling</li>
              <li className="text-gray-300">Property Renting</li>
              <li className="text-gray-300">Legal Assistance</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <span className="text-gray-300">info@sardarproperty.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span className="text-gray-300">Main Street, City, State</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>© {new Date().getFullYear()} Sardar Property. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}