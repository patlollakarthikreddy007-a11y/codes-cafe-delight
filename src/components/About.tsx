import cafeInterior from "@/assets/cafe-interior.jpg";

const About = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-background to-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gradient">
              Our Story
            </h2>
            <div className="space-y-4 text-lg font-body text-foreground/80">
              <p>
                Founded in the heart of the digital age, CODEs CAFE bridges the gap between traditional Indian culinary heritage and modern café culture. Our passion lies in creating an authentic dining experience that celebrates the rich flavors of India.
              </p>
              <p>
                Every dish is crafted with premium ingredients and time-honored recipes passed down through generations. From aromatic biryanis to perfectly spiced curries, each meal tells a story of tradition, innovation, and love.
              </p>
              <p>
                Our coffee program features carefully selected beans, expertly roasted to complement our spice-forward cuisine. Whether you're here for a quick chai or a leisurely dinner, we provide a warm, welcoming space where technology professionals and food lovers alike can connect and unwind.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="text-center">
                <div className="text-3xl font-heading font-bold text-coffee-brown">500+</div>
                <div className="text-sm font-body text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-heading font-bold text-coffee-brown">50+</div>
                <div className="text-sm font-body text-muted-foreground">Authentic Dishes</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="card-elegant p-4">
              <img 
                src={cafeInterior} 
                alt="CODEs CAFE Interior - Modern Indian restaurant with warm lighting and contemporary design"
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-warm-gold rounded-full flex items-center justify-center shadow-gold">
              <span className="text-2xl">☕</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;