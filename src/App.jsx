// Version: 1.1.2 - Force Sync Update
// Status: Production Ready (Görsel ve yapılandırma doğrulaması)

import React, { useState, useEffect } from 'react';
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
      title: "Luxury Kitchen & Living Room - Mahmutlar",
      before: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1631&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1548&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Modern Bathroom Sanctuary - Kestel",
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
  <svg width="42" height="42" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 drop-shadow-sm">
    <rect width="40" height="40" rx="10" fill="#059669"/>
    <path d="M20 10L12 18V28H28V18L20 10Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 23H24" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M20 20V26" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

const IconMap = {
  Camera, Compass, Hammer, Phone, Mail, ChevronRight, Menu, X, Instagram, CheckCircle, Building, Globe, Wrench, ClipboardList, Key
};

// --- BİLEŞENLER ---

const BeforeAfterSlider = ({ beforeImage, afterImage, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="group relative w-full max-w-5xl mx-auto h-[350px] md:h-[550px] overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] mb-16 border border-white/20">
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${afterImage})` }}
      />
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center border-r-2 border-white/80 z-10"
        style={{ 
          backgroundImage: `url(${beforeImage})`,
          width: `${sliderPosition}%`,
          boxShadow: '10px 0 30px rgba(0,0,0,0.2)'
        }}
      />
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
      />
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-emerald-500">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
            <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold z-20 border border-white/20">BEFORE</div>
      <div className="absolute top-6 right-6 bg-emerald-600/60 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold z-20 border border-white/20">AFTER</div>
      <div className="absolute bottom-6 left-0 right-0 text-center z-20">
        <span className="bg-white/90 backdrop-blur-md text-gray-900 px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg border border-white/50">
          {title}
        </span>
      </div>
    </div>
  );
};

const ServiceCard = ({ iconName, title, desc, features, onGetQuote }) => {
  const Icon = IconMap[iconName] || Compass;
  return (
    <div className="bg-white p-10 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group">
      <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 mb-8 text-sm leading-relaxed flex-grow">{desc}</p>
      <div className="space-y-4 mb-10">
        {features.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle size={12} className="text-emerald-600" />
            </div>
            <span className="text-sm text-gray-700 font-medium">{item}</span>
          </div>
        ))}
      </div>
      <button 
        onClick={() => onGetQuote(title)}
        className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-gray-200"
      >
        Get a Quote
      </button>
    </div>
  );
};

const ProcessStep = ({ number, title, desc, icon: Icon }) => (
  <div className="relative flex flex-col items-center text-center px-4">
    <div className="w-20 h-20 rounded-3xl bg-white text-emerald-600 flex items-center justify-center text-3xl font-bold mb-6 z-10 shadow-xl border border-emerald-50 group hover:bg-emerald-600 hover:text-white transition-all duration-300">
      {Icon ? <Icon size={32} /> : number}
    </div>
    <h3 className="text-xl font-extrabold text-gray-900 mb-3">{title}</h3>
    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projectType, setProjectType] = useState('Full Home Renovation');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const { hero, projects, services } = content;

  const handleGetQuote = (serviceTitle) => {
    let type = 'Full Home Renovation';
    if (serviceTitle === 'Virtual Vision') type = 'Interior Design (3D Only)';
    else if (serviceTitle === 'Technical Support') type = 'Technical Repairs & Maintenance';
    else if (serviceTitle === 'Housing Complex / Commercial Project') type = 'Housing Complex / Commercial Project';
    
    setProjectType(type);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Logo />
              <div className="flex flex-col">
                <span className={`text-xl font-black tracking-tight leading-none ${isScrolled ? 'text-gray-900' : 'text-gray-900'}`}>
                  PRIME<span className="text-emerald-600">RENOVATE</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 mt-1 uppercase">Alanya Turkey</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-10">
              {['Portfolio', 'Services', 'Process'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold text-gray-600 hover:text-emerald-600 transition-colors uppercase tracking-widest">{item}</a>
              ))}
              <a href="#contact" className="px-6 py-3 bg-emerald-600 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/20 transition-all">
                Free Consultation
              </a>
            </div>

            <button className="md:hidden p-2 rounded-xl bg-gray-100 text-gray-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full p-8 space-y-6 shadow-2xl animate-in slide-in-from-top duration-300">
            {['Portfolio', 'Services', 'Process'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block text-xl font-bold text-gray-900" onClick={() => setIsMenuOpen(false)}>{item}</a>
            ))}
            <a href="#contact" className="block w-full py-4 bg-emerald-600 text-white text-center rounded-xl font-bold" onClick={() => setIsMenuOpen(false)}>Get Started</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-44 pb-32 lg:pt-56 lg:pb-44 px-6 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 -skew-x-12 translate-x-1/4 pointer-events-none z-0"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-emerald-100 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Professional Home Management
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tightest mb-10 leading-[1.05]">
            {hero.title} <br className="hidden lg:block" />
            <span className="text-emerald-600 italic font-serif serif-italic">{hero.subtitle}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mb-14 leading-relaxed font-medium">
            {hero.desc}
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#contact" className="px-10 py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all hover:-translate-y-1 shadow-2xl shadow-gray-300">
              Start Your Project
            </a>
            <a href="#portfolio" className="px-10 py-5 bg-white text-gray-900 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-3">
              <Camera size={24} className="text-emerald-600" />
              View Portfolio
            </a>
          </div>
        </div>
      </header>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Real Transformations</h2>
              <p className="text-lg text-gray-500 font-medium">We bridge the gap between "Old Turkish Style" and "Modern European Comfort".</p>
            </div>
            <div className="flex gap-4">
              <div className="px-6 py-3 bg-white rounded-full border border-gray-200 text-sm font-bold text-gray-600 shadow-sm">250+ Projects Completed</div>
            </div>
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
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 tracking-tight">Our Expertise</h2>
            <div className="w-24 h-2 bg-emerald-500 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
              Tailored solutions for every need, from conceptual 3D designs to complete on-site project management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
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

          {/* B2B Complex Section */}
          <div className="bg-gray-900 rounded-[3rem] p-10 md:p-20 text-white shadow-3xl overflow-hidden relative">
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-emerald-600/20 to-transparent pointer-events-none"></div>
             <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1">
                   <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-white/10">
                      <Building size={16} />
                      <span>Commercial & B2B Solutions</span>
                   </div>
                   <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Complex & Site <br/>Management</h3>
                   <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-xl">
                      Professional subcontracting for residential complexes (Siteler) and HOAs. We specialize in exterior renovations, communal areas, and long-term maintenance contracts.
                   </p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 text-sm">
                      {['Facade Painting', 'Pool Renovations', 'Roof Insulation', 'Common Areas'].map(item => (
                        <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                          <CheckCircle size={20} className="text-emerald-500 flex-shrink-0" />
                          <span className="font-bold uppercase tracking-wider text-[11px]">{item}</span>
                        </div>
                      ))}
                   </div>
                   <button 
                     onClick={() => handleGetQuote('Housing Complex / Commercial Project')}
                     className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-600/30"
                   >
                      Commercial Request
                   </button>
                </div>
                <div className="w-full lg:w-1/2 relative">
                   <div className="absolute -inset-4 bg-emerald-500/20 rounded-[3rem] blur-2xl"></div>
                   <img 
                     src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" 
                     alt="Complex renovation" 
                     className="rounded-[2.5rem] shadow-2xl w-full h-[450px] object-cover relative z-10 border border-white/10"
                   />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 bg-emerald-50/30 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">The Prime Path</h2>
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-xs">How we work while you relax</p>
          </div>
          <div className="grid md:grid-cols-5 gap-12 relative">
            <div className="absolute top-10 left-0 right-0 h-0.5 bg-emerald-100 hidden md:block"></div>
            <ProcessStep number={1} icon={Phone} title="Discovery" desc="Detailed call to understand your vision, budget, and property specifications." />
            <ProcessStep number={2} icon={Compass} title="Design" desc="3D SketchUp modeling and transparent cost breakdown for your approval." />
            <ProcessStep number={3} icon={ClipboardList} title="Contract" desc="Legal agreement with fixed timelines and quality guarantees." />
            <ProcessStep number={4} icon={Hammer} title="Build" desc="Expert execution with weekly high-quality video and photo reports." />
            <ProcessStep number={5} icon={Handshake} title="Delivery" desc="Turnkey delivery after professional cleaning and final inspection." />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gray-50 rounded-[3.5rem] p-8 md:p-20 shadow-inner border border-gray-100 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
            <div className="max-w-3xl mx-auto relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">Start Your Journey</h2>
                <p className="text-gray-500 font-medium">Your dream home in Alanya is just a message away.</p>
              </div>
              
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                    <input type="text" className="w-full px-6 py-5 rounded-2xl bg-white border border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all shadow-sm font-medium" placeholder="Ex: John Doe" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                    <input type="email" className="w-full px-6 py-5 rounded-2xl bg-white border border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all shadow-sm font-medium" placeholder="Ex: john@norway.com" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Select Service</label>
                  <select 
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-6 py-5 rounded-2xl bg-white border border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all shadow-sm font-bold text-gray-700"
                  >
                    <option>Full Home Renovation</option>
                    <option>Kitchen Only</option>
                    <option>Bathroom Only</option>
                    <option>Technical Repairs & Maintenance</option>
                    <option>Interior Design (3D Only)</option>
                    <option>Housing Complex / Commercial Project</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">Your Vision</label>
                  <textarea rows="4" className="w-full px-6 py-5 rounded-2xl bg-white border border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all shadow-sm font-medium" placeholder="Tell us about your property..."></textarea>
                </div>
                <button type="button" className="w-full py-6 bg-emerald-600 text-white rounded-2xl font-black text-xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-600/30 hover:-translate-y-1">
                  Request Free Consultation
                </button>
              </form>

              <div className="mt-20 pt-10 border-t border-gray-200 grid sm:grid-cols-3 gap-10">
                <a href="mailto:primerenovatealanya@gmail.com" className="group flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-500">Email Us</span>
                </a>
                <a href="tel:+905065924004" className="group flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Phone size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-500">+90 506 592 40 04</span>
                </a>
                <a href="#" className="group flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Instagram size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-500">@primerenovatealanya</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-100 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">
            &copy; {new Date().getFullYear()} Prime Renovate Alanya - Built for Excellence | v1.1.2 FINAL SYNC
          </p>
        </div>
      </footer>
    </div>
  );
};

// Handshake icon fallback component
const Handshake = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </svg>
);

export default App;