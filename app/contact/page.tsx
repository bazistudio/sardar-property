// app/contact/page.tsx
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
      <p className="text-gray-600 mb-10">Get in touch with our team for any inquiries</p>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Phone className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Phone</h3>
                <p className="text-gray-600">+91 98765 43210</p>
                <p className="text-gray-600">+91 98765 43211</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Mail className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Email</h3>
                <p className="text-gray-600">info@sardarproperty.com</p>
                <p className="text-gray-600">support@sardarproperty.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <MapPin className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Address</h3>
                <p className="text-gray-600">123 Property Plaza</p>
                <p className="text-gray-600">Main Street, Mumbai, Maharashtra 400001</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Clock className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Business Hours</h3>
                <p className="text-gray-600">Monday - Friday: 9:00 AM - 7:00 PM</p>
                <p className="text-gray-600">Saturday: 10:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form */}
        <div className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">First Name</label>
                <input type="text" className="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label className="block mb-2">Last Name</label>
                <input type="text" className="w-full border rounded px-3 py-2" />
              </div>
            </div>
            <div>
              <label className="block mb-2">Email</label>
              <input type="email" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block mb-2">Phone</label>
              <input type="tel" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block mb-2">Message</label>
              <textarea className="w-full border rounded px-3 py-2 h-32"></textarea>
            </div>
            <button className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-primary/90">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}