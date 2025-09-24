import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-4">
            Visit Us Today
          </h2>
          <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
            Ready to experience authentic Indian flavors? Reserve your table or get in touch with us
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-elegant">
            <div className="p-8">
              <h3 className="text-2xl font-heading font-bold text-coffee-brown mb-6">
                Make a Reservation
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Full Name
                    </label>
                    <Input 
                      id="name"
                      name="name"
                      placeholder="Your name"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input 
                      id="phone"
                      name="phone"
                      placeholder="+91 98765 43210"
                      className="w-full"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input 
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Special Requests
                  </label>
                  <Textarea 
                    id="message"
                    name="message"
                    placeholder="Any dietary restrictions, special occasions, or preferences..."
                    rows={4}
                    className="w-full"
                  />
                </div>
                <Button 
                  className="btn-primary w-full text-lg py-3"
                  onClick={(e) => {
                    e.preventDefault();
                    // Get form data
                    const form = (e.target as HTMLElement).closest('form') as HTMLFormElement;
                    const name = (form.querySelector('#name') as HTMLInputElement)?.value;
                    const phone = (form.querySelector('#phone') as HTMLInputElement)?.value;
                    const email = (form.querySelector('#email') as HTMLInputElement)?.value;
                    
                    if (!name || !phone || !email) {
                      alert('Please fill in all required fields (Name, Phone, Email)');
                      return;
                    }
                    
                    alert(`Thank you ${name}! Your reservation request has been received. We'll contact you at ${phone} to confirm your table.`);
                    form.reset();
                  }}
                >
                  Reserve Table
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="card-elegant">
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-cream" />
                  </div>
                  <h4 className="font-heading font-semibold text-coffee-brown mb-2">Address</h4>
                  <p className="text-muted-foreground font-body text-sm">
                    123 Tech Park Road<br />
                    Bangalore, Karnataka<br />
                    560001, India
                  </p>
                </div>
              </div>

              <div className="card-elegant">
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6 text-cream" />
                  </div>
                  <h4 className="font-heading font-semibold text-coffee-brown mb-2">Phone</h4>
                  <p className="text-muted-foreground font-body text-sm">
                    +91 98765 43210<br />
                    +91 80 2345 6789
                  </p>
                </div>
              </div>

              <div className="card-elegant">
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-cream" />
                  </div>
                  <h4 className="font-heading font-semibold text-coffee-brown mb-2">Hours</h4>
                  <p className="text-muted-foreground font-body text-sm">
                    Mon-Thu: 11AM-10PM<br />
                    Fri-Sun: 10AM-11PM
                  </p>
                </div>
              </div>

              <div className="card-elegant">
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-coffee-brown rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-cream" />
                  </div>
                  <h4 className="font-heading font-semibold text-coffee-brown mb-2">Email</h4>
                  <p className="text-muted-foreground font-body text-sm">
                    hello@codescafe.com<br />
                    reservations@codescafe.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card-elegant">
              <div className="p-4">
                <div className="w-full h-64 bg-gradient-to-br from-muted to-secondary rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-coffee-brown mx-auto mb-4" />
                    <p className="text-muted-foreground font-body">
                      Interactive Map<br />
                      <span className="text-sm">123 Tech Park Road, Bangalore</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;