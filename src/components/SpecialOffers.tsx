import { Clock, Coffee, Utensils } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Happy Hour",
    subtitle: "Daily 3-6 PM",
    description: "20% off all beverages and appetizers",
    icon: Coffee,
    color: "bg-gradient-to-br from-warm-gold to-amber-400"
  },
  {
    id: 2,
    title: "Weekend Brunch",
    subtitle: "Sat & Sun 10-3 PM",
    description: "Special brunch menu with fusion dishes",
    icon: Utensils,
    color: "bg-gradient-to-br from-coffee-brown to-amber-800"
  },
  {
    id: 3,
    title: "Chef's Special",
    subtitle: "Daily Feature",
    description: "Rotating seasonal dishes with authentic flavors",
    icon: Clock,
    color: "bg-gradient-to-br from-orange-400 to-red-500"
  }
];

const SpecialOffers = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-secondary/30 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-4">
            Special Offers
          </h2>
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on our exclusive deals and seasonal specialties
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer) => {
            const IconComponent = offer.icon;
            return (
              <div key={offer.id} className="card-elegant group relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="w-full h-full bg-repeat" 
                       style={{ 
                         backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='m0 40l40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")` 
                       }}>
                  </div>
                </div>
                
                <div className="relative p-8 text-center">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${offer.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-heading font-bold text-coffee-brown mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-warm-gold font-semibold mb-3 font-body">
                    {offer.subtitle}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {offer.description}
                  </p>
                  
                  {/* Decorative element */}
                  <div className="mt-6 w-12 h-0.5 bg-gradient-to-r from-transparent via-warm-gold to-transparent mx-auto"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;