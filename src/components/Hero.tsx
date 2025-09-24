import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-6xl md:text-8xl font-heading font-bold mb-6 animate-fade-in">
          CODEs CAFE
        </h1>
        <p className="text-xl md:text-2xl font-body mb-4 opacity-90 animate-fade-in [animation-delay:0.2s]">
          Where Technology Meets Tradition
        </p>
        <p className="text-lg md:text-xl font-body mb-8 opacity-80 max-w-2xl mx-auto animate-fade-in [animation-delay:0.4s]">
          Experience authentic Indian flavors crafted with love, paired with the finest artisanal coffee in a modern, welcoming atmosphere.
        </p>
        <div className="space-x-4 animate-fade-in [animation-delay:0.6s]">
          <Button 
            className="btn-hero text-lg px-8 py-4"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reserve a Table
          </Button>
          <Button 
            variant="outline" 
            className="text-white border-white hover:bg-white hover:text-coffee-brown text-lg px-8 py-4"
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Menu
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;