import { Instagram, Facebook, Twitter, Coffee } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-coffee-brown to-espresso text-cream">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-warm-gold rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-coffee-brown" />
              </div>
              <h3 className="text-2xl font-heading font-bold">CODEs CAFE</h3>
            </div>
            <p className="text-cream/80 font-body mb-6 max-w-md">
              Where technology meets tradition. Experience authentic Indian flavors and artisanal coffee in a modern, welcoming atmosphere.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-warm-gold hover:text-coffee-brown transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-warm-gold hover:text-coffee-brown transition-all duration-300"
                aria-label="Like us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-warm-gold hover:text-coffee-brown transition-all duration-300"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li><a href="#menu" className="text-cream/80 hover:text-warm-gold transition-colors">Menu</a></li>
              <li><a href="#about" className="text-cream/80 hover:text-warm-gold transition-colors">About Us</a></li>
              <li><a href="#offers" className="text-cream/80 hover:text-warm-gold transition-colors">Special Offers</a></li>
              <li><a href="#contact" className="text-cream/80 hover:text-warm-gold transition-colors">Contact</a></li>
              <li><a href="#" className="text-cream/80 hover:text-warm-gold transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 font-body text-cream/80">
              <li>123 Tech Park Road</li>
              <li>Bangalore, Karnataka 560001</li>
              <li>+91 98765 43210</li>
              <li>hello@codescafe.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 mt-8 pt-8 text-center">
          <p className="text-cream/60 font-body">
            © 2024 CODEs CAFE. All rights reserved. | Crafted with ❤️ for food lovers and tech enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;