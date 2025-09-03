import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Droplets, 
  Home, 
  Zap, 
  Wrench, 
  AlertTriangle, 
  Hammer,
  Bath,
  ChefHat,
  Thermometer,
  Filter,
  Phone,
  Settings
} from "lucide-react";

const services = [
  {
    icon: AlertTriangle,
    title: "Emergency Plumbing",
    description: "24/7 emergency response for burst pipes, major leaks, and urgent plumbing issues.",
    features: ["Available 24/7", "Rapid response", "Emergency repairs", "Water shut-off"]
  },
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    description: "Advanced leak detection technology to find and fix leaks quickly and efficiently.",
    features: ["Electronic leak detection", "Pipe repair", "Slab leak repair", "Hidden leak location"]
  },
  {
    icon: Home,
    title: "Drain Cleaning",
    description: "Professional drain cleaning services to clear clogs and restore proper flow.",
    features: ["Hydro jetting", "Snake services", "Video inspection", "Preventive maintenance"]
  },
  {
    icon: Thermometer,
    title: "Water Heater Services",
    description: "Complete water heater installation, repair, and maintenance for all types.",
    features: ["Tank & tankless units", "Installation & repair", "Maintenance", "Energy efficiency"]
  },
  {
    icon: Wrench,
    title: "Pipe Installation",
    description: "New pipe installation and replacement using the latest materials and techniques.",
    features: ["PEX & copper pipes", "Pipe replacement", "Repiping services", "Code compliance"]
  },
  {
    icon: Bath,
    title: "Bathroom Plumbing",
    description: "Complete bathroom plumbing services from fixtures to full renovations.",
    features: ["Toilet installation", "Shower & tub work", "Fixture replacement", "Bathroom remodels"]
  },
  {
    icon: ChefHat,
    title: "Kitchen Plumbing",
    description: "Kitchen plumbing installation and repair for sinks, disposals, and appliances.",
    features: ["Sink installation", "Garbage disposal", "Dishwasher hookup", "Water filtration"]
  },
  {
    icon: Settings,
    title: "Fixture Installation",
    description: "Professional installation of all plumbing fixtures and appliances.",
    features: ["Faucets & sinks", "Toilets & bidets", "Appliance hookups", "Shut-off valves"]
  },
  {
    icon: Filter,
    title: "Water Filtration",
    description: "Water quality improvement with filtration and softening systems.",
    features: ["Whole house filters", "Water softeners", "Reverse osmosis", "Water testing"]
  },
  {
    icon: Hammer,
    title: "Repiping Services",
    description: "Complete home repiping with modern materials for improved water quality.",
    features: ["Full house repiping", "Partial replacement", "Copper to PEX", "Leak prevention"]
  },
  {
    icon: Zap,
    title: "Sewer Line Services",
    description: "Sewer line inspection, cleaning, and repair to prevent backups and damage.",
    features: ["Video inspection", "Sewer cleaning", "Line replacement", "Root removal"]
  },
  {
    icon: AlertTriangle,
    title: "Gas Line Services",
    description: "Safe gas line installation and repair for appliances and heating systems.",
    features: ["Gas line installation", "Leak detection", "Appliance hookup", "Safety inspections"]
  }
];

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400&h=300&fit=crop",
    alt: "Professional plumber installing pipes"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=300&fit=crop",
    alt: "Modern bathroom renovation"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop",
    alt: "Emergency plumbing repair"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
    alt: "Water heater installation"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1629236714692-72f0c2a60d5c?w=400&h=300&fit=crop",
    alt: "Kitchen sink installation"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1586281010691-e5d90ca30586?w=400&h=300&fit=crop",
    alt: "Professional plumbing tools"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    alt: "Pipe repair work"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    alt: "Modern plumbing fixtures"
  }
];

export const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Plumbing Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive plumbing solutions for your home and business
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Work Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Take a look at some of our recent plumbing projects and quality workmanship
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
              <div 
                key={image.id} 
                className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Service Areas
            </h2>
            <p className="text-lg text-muted-foreground">
              We proudly serve the following areas with fast, reliable plumbing services
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              "Downtown", "Westside", "Eastside", "Northside",
              "Southside", "Midtown", "Suburbs", "Industrial District"
            ].map((area, index) => (
              <div key={index} className="text-center py-4 px-6 bg-muted/30 rounded-lg">
                <span className="font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-destructive text-destructive-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Plumbing Emergency?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Don't wait! Our emergency team is available 24/7 to handle urgent plumbing issues
            </p>
            <Button size="lg" variant="secondary" asChild>
              <a href="tel:+1234567890">
                <Phone className="mr-2" size={20} />
                Emergency Line: (123) 456-7890
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Professional Plumbing Service?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for a free estimate on any of our plumbing services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="tel:+1234567890">
                <Phone className="mr-2" size={20} />
                Call: (123) 456-7890
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/contact">
                Request Free Quote
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};