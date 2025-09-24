import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Engineer",
    content: "CODEs CAFE has become my go-to spot for authentic Indian food. The butter chicken is incredible, and the atmosphere is perfect for both work meetings and casual dining.",
    rating: 5,
    avatar: "PS"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Tech Lead",
    content: "Finally found a place that serves genuine South Indian food! The masala dosa reminds me of home. Great coffee too - perfect for long coding sessions.",
    rating: 5,
    avatar: "RK"
  },
  {
    id: 3,
    name: "Anita Patel",
    role: "Product Manager", 
    content: "The fusion of traditional flavors with modern presentation is outstanding. Their chai latte is the best in the city, and the service is always exceptional.",
    rating: 5,
    avatar: "AP"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-coffee-brown/5 to-warm-gold/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
            Hear from our community of food lovers and tech professionals
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card-elegant group">
              <div className="p-8">
                {/* Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warm-gold text-warm-gold" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-center mb-6">
                  <p className="text-foreground/80 font-body italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </blockquote>
                
                {/* Author */}
                <div className="text-center">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-coffee-brown to-warm-gold rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <span className="text-white font-bold font-heading">
                      {testimonial.avatar}
                    </span>
                  </div>
                  
                  {/* Name and Role */}
                  <h4 className="font-heading font-semibold text-coffee-brown mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-muted-foreground text-sm font-body">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating Summary */}
        <div className="text-center mt-12 p-8 bg-card rounded-xl border border-border">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-warm-gold text-warm-gold" />
              ))}
            </div>
            <span className="text-2xl font-heading font-bold text-coffee-brown">5.0</span>
          </div>
          <p className="text-muted-foreground font-body">
            Based on 150+ reviews across Google, Zomato, and Swiggy
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;