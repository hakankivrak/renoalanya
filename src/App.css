// Version: 1.0.0 - Locked Release
// Status: Production Ready (Domain ve yayınlama öncesi son kararlı sürüm)

import React, { useState } from 'react';
import { Camera, Compass, Hammer, Phone, Mail, ChevronRight, Menu, X, Instagram, CheckCircle, Building, Globe, Wrench, ClipboardList, Key } from 'lucide-react';

// --- SABİT İÇERİK VERİLERİ ---
const content = {
  hero: {
    title: "European Standard Renovation",
    subtitle: "for Your Holiday Home",
    desc: "We manage your entire renovation process remotely with premium quality. From 3D SketchUp design to the final tile, tailored for owners living abroad."
  },
  projects: [
    {
      id: 1,
      title: "Kitchen & Living Room Renovation - Mahmutlar",
      before: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1631&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1548&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Complete Bathroom Overhaul - Kestel",
      before: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?q=80&w=1470&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1470&auto=format&fit=crop"
    }
  ],
  services: [
    {
      id: 1,
      title: "Virtual Vision",
      desc: "Perfect if you have your own workers but need a professional design plan.",
      iconName: "Compass",
      features: ["3D SketchUp Modeling", "High-res Renders", "Design Consultation", "Digital Delivery"]
    },
    {
      id: 2,
      title: "Technical Roadmap",
      desc: "Design plus a detailed shopping list and cost estimation.",
      iconName: "Hammer",
      features: ["Everything in Virtual Vision", "Bill of Materials (BOM)", "Cost Estimation Excel", "Supplier Recommendations"]
    },
    {
      id: 3,
      title: "Technical Support",
      desc: "Fast and reliable technical repairs for your home while you are away.",
      iconName: "Wrench",
      features: ["Plumbing & Electric Works", "AC Maintenance", "Painting & Minor Fixes", "Emergency Repairs"]
    },
    {
      id: 4,
      title: "Turnkey Management",
      desc: "Full remote management. Give us the keys, get your dream home.",
      iconName: "CheckCircle",
      features: ["Full Project Management", "Weekly Video Reports", "Worker Coordination", "Key Delivery"]
    }
  ]
};

// --- YENİ LOGO BİLEŞENİ ---
const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <rect width="40" height="40" rx="8" fill="#059669"/>
    <path d="M20 8L10 16V30H30V16L20 8Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 22H25" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M20 18V26" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// --- BİLEŞENLER ---

const IconMap = {
  Camera, Compass, Hammer, Phone, Mail, ChevronRight, Menu, X, Instagram, CheckCircle, Building, Globe, Wrench, ClipboardList, Key
};

const BeforeAfterSlider = ({ beforeImage, afterImage, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleDrag = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[500px] overflow-hidden rounded-xl shadow-2xl mb-12 group">
      {/* After Image (Background) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${afterImage})` }}
      />
      {/* Before Image (Foreground - Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center border-r-4 border-white"
        style={{ 
          backgroundImage: `url(${beforeImage})`,
          width: `${sliderPosition}%` 
        }}
      />
      {/* Slider Input */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleDrag}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
      {/* Slider Handle Visual */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-sm font-bold z-10 pointer-events-none">BEFORE</div>
      <div className="absolute top-4 right-4 bg-emerald-600/80 text-white px-3 py-1 rounded text-sm font-bold z-10 pointer-events-none">AFTER</div>
      <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none z-10">
        <span className="bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">{title}</span>
      </div>
    </div>
  );
};

const ServiceCard = ({ iconName, title, desc, features, onGetQuote }) => {
  const Icon = IconMap[iconName] || Compass;
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-6">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 text-sm flex-grow">{desc}</p>
      <div className="space-y-3 mb-8">
        {features.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <CheckCircle size={16} className="text-emerald-500 mt-1 flex-shrink-0" />
            <span className="text-sm text-gray-700">{item}</span>
          </div>
        ))}
      </div>
      <button 
        onClick={() => onGetQuote(title)}
        className="w-full py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
      >
        Get a Quote
      </button>
    </div>
  );
};

const ProcessStep = ({ number, title, desc, icon: Icon }) => (
  <div className="relative flex flex-col items-center text-center max-w-xs mx-auto">
    <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center text-2xl font-bold mb-4 z-10 shadow-lg shadow-emerald-600/30">
      {Icon ? <Icon size={28} /> : number}
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{desc}</p>
  </div>
);

// --- ANA UYGULAMA ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projectType, setProjectType] = useState('Full Home Renovation');
  
  const { hero, projects, services } = content;

  const handleGetQuote = (serviceTitle) => {
    let type = 'Full Home Renovation';
    
    // Hizmet başlıklarını form seçenekleriyle eşleştiriyoruz
    if (serviceTitle === 'Virtual Vision') type = 'Interior Design (3D Only)';
    else if (serviceTitle === 'Technical Support') type = 'Technical Repairs & Maintenance';
    else if (serviceTitle === 'Housing Complex / Commercial Project') type = 'Housing Complex / Commercial Project';
    else if (serviceTitle === 'Technical Roadmap') type = 'Full Home Renovation';
    else if (serviceTitle === 'Turnkey Management') type = 'Full Home Renovation';

    setProjectType(type);

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <Logo />
              {/* Güncellenmiş Marka İsmi */}
              <span className="text-xl font-bold text-gray-900 tracking-tight">Prime<span className="text-emerald-600">Renovate</span> Alanya</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#portfolio" className="text-sm font-medium hover:text-emerald-600 transition-colors">Portfolio</a>
              <a href="#services" className="text-sm font-medium hover:text-emerald-600 transition-colors">Services</a>
              <a href="#process" className="text-sm font-medium hover:text-emerald-600 transition-colors">Process</a>
              <a href="#contact" className="px-5 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                Free Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full p-4 space-y-4 shadow-xl">
            <a href="#portfolio" className="block text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
            <a href="#services" className="block text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#process" className="block text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Process</a>
            <a href="#contact" className="block text-emerald-600 font-bold" onClick={() => setIsMenuOpen(false)}>Contact Us</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover opacity-10" />
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Serving International Homeowners in Alanya & Antalya
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-8">
            {hero.title} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">{hero.subtitle}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            {hero.desc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="px-8 py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-transform hover:-translate-y-1 shadow-lg shadow-gray-900/20">
              Start Your Project
            </a>
            <a href="#portfolio" className="px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <Camera size={20} />
              See Transformations
            </a>
          </div>
        </div>
      </header>

      {/* Before/After Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real Transformations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Drag the slider to see how we transform dated properties into modern, Mediterranean sanctuaries.
            </p>
          </div>

          {projects.map((project) => (
            <BeforeAfterSlider 
              key={project.id}
              beforeImage={project.before}
              afterImage={project.after}
              title={project.title}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Can We Help?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From small repairs to full turnkey renovation, we are your local partner.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map(service => (
              <ServiceCard 
                key={service.id}
                iconName={service.iconName}
                title={service.title}
                desc={service.desc}
                features={service.features}
                onGetQuote={handleGetQuote}
              />
            ))}
          </div>

          {/* B2B / Complex Section */}
          <div className="bg-emerald-900 rounded-2xl p-8 md:p-12 text-white shadow-2xl overflow-hidden relative">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 pointer-events-none"></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-100 text-sm font-medium mb-4 border border-emerald-700">
                      <Building size={16} />
                      <span>For Site Managements & HOAs</span>
                   </div>
                   <h3 className="text-2xl md:text-3xl font-bold mb-4">Housing Complex & Site Solutions</h3>
                   <p className="text-emerald-100 mb-8 leading-relaxed">
                      We act as a professional subcontractor for residential complexes (Siteler) and large housing projects in Antalya region. 
                      Whether it's exterior facade painting, communal pool renovations, or roof repairs, we deliver with high European standards.
                   </p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-emerald-400 flex-shrink-0" />
                        <span className="text-sm font-medium">Exterior Facade Painting</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle size={20} className="text-emerald-400 flex-shrink-0" />
                         <span className="text-sm font-medium">Pool & Spa Area Renovation</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle size={20} className="text-emerald-400 flex-shrink-0" />
                         <span className="text-sm font-medium">Common Area Upgrades</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle size={20} className="text-emerald-400 flex-shrink-0" />
                         <span className="text-sm font-medium">Roof & Insulation Works</span>
                      </div>
                   </div>
                   <button 
                     onClick={() => handleGetQuote('Housing Complex / Commercial Project')}
                     className="inline-block px-8 py-3 bg-white text-emerald-900 rounded-lg font-bold hover:bg-emerald-50 transition-colors shadow-lg"
                   >
                      Get a Commercial Quote
                   </button>
                </div>
                <div className="w-full md:w-5/12">
                   <img 
                     src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=735&auto=format&fit=crop" 
                     alt="Complex renovation" 
                     className="rounded-xl shadow-2xl w-full h-80 object-cover border-4 border-emerald-800/50"
                   />
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-emerald-100 hidden md:block transform -translate-y-1/2 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Simple Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              How we manage your renovation remotely without you needing to be here.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-8">
            <ProcessStep number={1} icon={Phone} title="Discovery Call" desc="We discuss your needs, budget, and gather floor plans or measurements." />
            <ProcessStep number={2} icon={Compass} title="Design & Quote" desc="We create a 3D SketchUp model and provide a detailed cost estimation." />
            <ProcessStep number={3} icon={ClipboardList} title="Secure Contract" desc="We sign a transparent agreement with clear milestones and payment schedule." />
            <ProcessStep number={4} icon={Hammer} title="Execution" desc="Our team works on site while you receive weekly video updates." />
            <ProcessStep number={5} icon={Key} title="Key Delivery" desc="We clean everything, do the final check, and hand over your ready-to-use home." />
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Remote Management?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Camera size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Weekly Video Updates</h4>
                    <p className="text-gray-400">You don't need to fly to Turkey. We send detailed video walkthroughs every week.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Compass size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Transparent SketchUp Design</h4>
                    <p className="text-gray-400">See exactly what you will get before we break a single tile. No surprises.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">International Standards, Local Network</h4>
                    <p className="text-gray-400">We bridge the gap between local workforce and your quality expectations, whether you are from Norway, UK, or Germany.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1594912959648-b4b3c9cb5b13?q=80&w=1470&auto=format&fit=crop" 
                alt="Architect working" 
                className="rounded-xl shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl text-gray-900 hidden md:block">
                <p className="font-bold text-4xl text-emerald-600 mb-1">100%</p>
                <p className="font-medium text-sm">Transparency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-emerald-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Start Your Renovation Journey</h2>
              <p className="text-gray-600">Send us details about your property in Alanya/Antalya. We will get back to you with a preliminary assessment.</p>
            </div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                <select 
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all bg-white"
                >
                  <option>Full Home Renovation</option>
                  <option>Kitchen Only</option>
                  <option>Bathroom Only</option>
                  <option>Technical Repairs & Maintenance</option>
                  <option>Interior Design (3D Only)</option>
                  <option>Housing Complex / Commercial Project</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="Tell us about your property and vision..."></textarea>
              </div>
              <button type="button" className="w-full py-4 bg-emerald-600 text-white rounded-lg font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/30">
                Request Free Consultation
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-center items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <a href="mailto:primerenovatealanya@gmail.com" className="hover:text-emerald-600 transition-colors">primerenovatealanya@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={18} />
                <a href="tel:+905065924004" className="hover:text-emerald-600 transition-colors">+90 506 592 40 04</a>
              </div>
              <div className="flex items-center gap-2">
                <Instagram size={18} />
                <a href="#" className="hover:text-emerald-600 transition-colors">@primerenovatealanya</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-white font-bold text-lg">Prime<span className="text-emerald-500">Renovate</span> Alanya</span>
            <p className="text-sm mt-2">Professional Renovation Management for International Homeowners.</p>
          </div>
          <div className="text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;