// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">About Sardar Property</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            Transforming traditional property business into a digital, AI-powered platform that connects 
            buyers, sellers, and agents with intelligent solutions.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To become India,s most trusted digital property platform by leveraging AI and technology 
            to simplify property transactions.
          </p>
        </div>
        
        <div className="bg-light p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="bg-primary text-white p-2 rounded">✓</div>
              <div>
                <h3 className="font-bold">AI-Powered Valuation</h3>
                <p className="text-gray-600 text-sm">Accurate property pricing using machine learning</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-primary text-white p-2 rounded">✓</div>
              <div>
                <h3 className="font-bold">Digital Documentation</h3>
                <p className="text-gray-600 text-sm">Secure digital contracts and verification</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-primary text-white p-2 rounded">✓</div>
              <div>
                <h3 className="font-bold">Virtual Tours</h3>
                <p className="text-gray-600 text-sm">360° virtual property viewing</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}