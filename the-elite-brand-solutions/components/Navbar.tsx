
import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;
  
  const isSolid = scrolled || location.pathname !== '/';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isSolid ? 'bg-white/95 shadow-2xl py-2 backdrop-blur-lg' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`relative transition-all duration-500 transform group-hover:rotate-12 flex items-center justify-center rounded-xl font-heading font-black text-white ${
              isSolid ? 'bg-[#2e3192] w-10 h-10 text-xl' : 'bg-white text-[#2e3192] w-14 h-14 text-2xl'
            }`}>
              E
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-black leading-none tracking-tighter transition-all duration-300 ${
                isSolid ? 'text-[#2e3192] text-xl' : 'text-white text-2xl'
              }`}>
                THE ELITE
              </span>
              <span className={`text-[8px] uppercase tracking-[0.4em] font-black transition-colors ${
                isSolid ? 'text-gray-900' : 'text-white/60'
              }`}>
                BRAND SOLUTIONS
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group/link py-2 ${
                  isActive(link.path) 
                    ? (isSolid ? 'text-[#ed1e79]' : 'text-[#ed1e79]') 
                    : (isSolid ? 'text-gray-900' : 'text-white')
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-0 h-1 bg-[#ed1e79] transition-all duration-300 group-hover/link:w-full ${isActive(link.path) ? 'w-full' : ''}`} />
              </Link>
            ))}
            <Link 
              to="/contact" 
              className={`px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-xl ${
                isSolid 
                ? 'bg-[#2e3192] text-white hover:bg-[#ed1e79]' 
                : 'bg-white text-[#2e3192] hover:bg-[#ed1e79] hover:text-white'
              }`}
            >
              Consultation
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${isSolid ? 'text-[#2e3192]' : 'text-white'}`}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-white animate-in slide-in-from-top duration-300">
           <div className="flex flex-col h-full p-8">
              <div className="flex justify-between items-center mb-16">
                 <span className="font-heading font-black text-3xl text-[#2e3192]">ELITE</span>
                 <button onClick={() => setIsOpen(false)}><X size={32} /></button>
              </div>
              <div className="flex flex-col gap-8">
                 {navLinks.map(link => (
                    <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-4xl font-heading font-black text-gray-900">{link.name}</Link>
                 ))}
              </div>
           </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
