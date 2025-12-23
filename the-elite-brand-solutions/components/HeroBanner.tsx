
import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroBanner: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0a0c2e]">
      {/* City Backdrop (Inspired by Flyer) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2000&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-20 scale-110"
          alt="Cityscape"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c2e]/60 via-[#0a0c2e]/80 to-[#030014]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-white order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 animate-reveal-up">
              <Star size={14} className="text-[#ed1e79] fill-[#ed1e79]" />
              <span className="text-[10px] uppercase font-black tracking-[0.3em]">Premium Brand Architects</span>
            </div>
            
            <h3 className="text-3xl md:text-5xl font-heading font-light tracking-widest mb-2 opacity-0 animate-reveal-up delay-1">
              THE
            </h3>
            <h1 className="text-7xl md:text-[9rem] font-heading font-black tracking-tighter leading-[0.8] mb-6 opacity-0 animate-reveal-up delay-1">
              ELITE
            </h1>
            <h4 className="text-2xl md:text-3xl font-heading font-bold tracking-[0.2em] mb-12 opacity-0 animate-reveal-up delay-2 text-white/70">
              BRAND SOLUTIONS
            </h4>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-lg mb-12 leading-relaxed opacity-0 animate-reveal-up delay-3">
              We engineer digital dominance through data-backed strategy and world-class design logic.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-reveal-up delay-3">
              <Link 
                to="/services" 
                className="bg-white text-[#2e3192] px-12 py-5 rounded-full font-black text-lg hover:bg-[#ed1e79] hover:text-white transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3 group"
              >
                Our Services
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                to="/contact" 
                className="glass-panel text-white px-12 py-5 rounded-full font-black text-lg hover:bg-white/10 transition-all text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Flyer-Style Circular Images */}
          <div className="relative order-1 lg:order-2 h-[500px] flex items-center justify-center">
            {/* Main Center Circle */}
            <div className="relative z-20 w-72 h-72 md:w-96 md:h-96 flyer-circle animate-float-slow">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Main Branding"
              />
            </div>
            
            {/* Top Left Circle */}
            <div className="absolute top-0 left-0 w-32 h-32 md:w-44 md:h-44 flyer-circle z-10 animate-float-slow delay-2">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=400&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Collaboration"
              />
            </div>

            {/* Top Right Circle */}
            <div className="absolute top-10 right-0 w-24 h-24 md:w-36 md:h-36 flyer-circle z-30 animate-float-slow delay-1">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=400&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Strategy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
