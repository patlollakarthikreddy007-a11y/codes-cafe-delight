import { Button } from "@/components/ui/button";
import butterChicken from "@/assets/butter-chicken.jpg";
import masalaDosa from "@/assets/masala-dosa.jpg";
import biryani from "@/assets/biryani.jpg";
import samosas from "@/assets/samosas.jpg";
import palakPaneer from "@/assets/palak-paneer.jpg";
import tandooriChicken from "@/assets/tandoori-chicken.jpg";
import chaiLatte from "@/assets/chai-latte.jpg";
import gulabJamun from "@/assets/gulab-jamun.jpg";

const menuItems = [
  {
    id: 1,
    name: "Butter Chicken",
    description: "Tender chicken in rich, creamy tomato-based curry",
    price: "₹420",
    image: butterChicken,
    category: "Main Course"
  },
  {
    id: 2,
    name: "Masala Dosa",
    description: "Crispy crepe filled with spiced potato curry",
    price: "₹180",
    image: masalaDosa,
    category: "South Indian"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice with marinated chicken and spices",
    price: "₹380",
    image: biryani,
    category: "Rice Dishes"
  },
  {
    id: 4,
    name: "Samosas (4 pcs)",
    description: "Crispy pastries filled with spiced vegetables",
    price: "₹120",
    image: samosas,
    category: "Appetizers"
  },
  {
    id: 5,
    name: "Palak Paneer",
    description: "Fresh cottage cheese in creamy spinach curry",
    price: "₹320",
    image: palakPaneer,
    category: "Vegetarian"
  },
  {
    id: 6,
    name: "Tandoori Chicken",
    description: "Clay oven grilled chicken with aromatic spices",
    price: "₹450",
    image: tandooriChicken,
    category: "Grilled"
  },
  {
    id: 7,
    name: "Masala Chai Latte",
    description: "Traditional Indian spiced tea with steamed milk",
    price: "₹80",
    image: chaiLatte,
    category: "Beverages"
  },
  {
    id: 8,
    name: "Gulab Jamun",
    description: "Sweet milk dumplings in rose-cardamom syrup",
    price: "₹140",
    image: gulabJamun,
    category: "Desserts"
  }
];

const Menu = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-4">
            Our Popular Menu
          </h2>
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
            Discover our signature dishes crafted with authentic Indian spices and the finest ingredients
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {menuItems.map((item) => (
            <div key={item.id} className="card-elegant group cursor-pointer">
              <div className="relative overflow-hidden rounded-t-xl">
                <img 
                  src={item.image} 
                  alt={`${item.name} - ${item.description}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-warm-gold text-coffee-brown px-2 py-1 rounded-full text-xs font-semibold">
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-coffee-brown text-cream px-3 py-1 rounded-full text-sm font-bold">
                    {item.price}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2 text-coffee-brown">
                  {item.name}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full Menu Button */}
        <div className="text-center">
          <Button 
            className="btn-primary text-lg px-8 py-4"
            onClick={() => alert('Full menu PDF would open here! You can connect this to a PDF viewer or detailed menu page.')}
          >
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Menu;