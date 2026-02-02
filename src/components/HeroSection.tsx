import { useState, useEffect } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import portrait from '@/assets/etewt.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-cinematic flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-20">
        {/* Portrait */}
        <div 
          className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
          }`}
        >
          <div className="relative w-64 h-80 md:w-80 md:h-[420px] lg:w-96 lg:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-sm" />
            <img 
              src={portrait} 
              alt="Film Editor Portrait"
              className="w-full h-full object-cover rounded-sm glow-gold-subtle"
            />
            <div className="absolute -inset-1 border border-primary/30 rounded-sm pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-primary/20" />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <p 
            className={`text-primary font-body text-sm tracking-[0.3em] uppercase mb-4 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Award-Winning
          </p>
          
          <h1 
            className={`font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-tight mb-6 transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="block">Film Editor</span>
            <span className="block text-gradient-gold">&amp; Visual</span>
            <span className="block">Storyteller</span>
          </h1>

          <p 
            className={`text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 font-body font-light transition-all duration-700 delay-900 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Crafting narratives through the art of editing. 
            From festival darlings to feature films.
          </p>

          <div 
            className={`flex flex-wrap gap-4 justify-center lg:justify-start transition-all duration-700 delay-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a 
              href="#films"
              className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body font-medium tracking-wide hover:glow-gold transition-all duration-300"
            >
              <Play className="w-4 h-4" />
              View Filmography
            </a>
            <a 
              href="#showreel"
              className="px-8 py-4 border border-foreground/20 text-foreground font-body font-medium tracking-wide hover:border-primary hover:text-primary transition-all duration-300"
            >
              Watch Showreel
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-muted-foreground text-xs tracking-widest uppercase font-body">Scroll</span>
        <ChevronDown className="w-5 h-5 text-primary scroll-indicator" />
      </div>
    </section>
  );
};

export default HeroSection;
