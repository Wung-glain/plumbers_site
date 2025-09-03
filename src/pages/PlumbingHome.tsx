import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { 
  Phone, 
  MessageCircle, 
  Wrench, 
  Shield, 
  Clock, 
  Star,
  CheckCircle,
  Droplets,
  Home as HomeIcon,
  Zap
} from "lucide-react";

const heroImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1200&h=600&fit=crop",
    alt: "Professional plumber fixing pipes"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1200&h=600&fit=crop",
    alt: "Modern bathroom installation"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&h=600&fit=crop",
    alt: "Emergency plumbing service"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=600&fit=crop",
    alt: "Water heater installation"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1629236714692-72f0c2a60d5c?w=1200&h=600&fit=crop",
    alt: "Kitchen plumbing work"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1586281010691-e5d90ca30586?w=1200&h=600&fit=crop",
    alt: "Professional plumbing tools"
  }
];

const features = [
  {
    icon: Clock,
    title: "24/7 Emergency Service",
    description: "Available round the clock for urgent plumbing needs"
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your protection"
  },
  {
    icon: Star,
    title: "Expert Technicians",
    description: "Highly skilled professionals with years of experience"
  },
  {
    icon: CheckCircle,
    title: "Quality Guaranteed",
    description: "100% satisfaction guarantee on all our work"
  }
];

const services = [
  {
    icon: Droplets,
    title: "Leak Repair",
    description: "Fast leak detection and repair services"
  },
  {
    icon: HomeIcon,
    title: "Drain Cleaning",
    description: "Professional drain cleaning and unclogging"
  },
  {
    icon: Zap,
    title: "Water Heater Service",
    description: "Installation, repair, and maintenance"
  },
  {
    icon: Wrench,
    title: "Pipe Installation",
    description: "New pipe installation and replacement"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    rating: 5,
    comment: "Excellent service! They fixed our emergency leak quickly and professionally. Highly recommended!"
  },
  {
    name: "Mike Davis",
    rating: 5,
    comment: "Very reliable and honest. Fair pricing and quality work. They're now our go-to plumbers."
  },
  {
    name: "Emily Chen",
    rating: 5,
    comment: "Outstanding customer service. They explained everything clearly and cleaned up after the job."
  }
];

export const PlumbingHome = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        <HeroCarousel images={heroImages} />
        
        {/* Hero Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Plumbing Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Fast, reliable, and affordable plumbing solutions for your home and business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-3" asChild>
                <a href="tel:+1234567890">
                  <Phone className="mr-2" size={20} />
                  Call Now: (123) 456-7890
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-white/20 hover:bg-white/30 text-white border-white" asChild>
                <Link to="/contact">
                  Request Free Quote
                </Link>
              </Button>
            </div>
            <div className="mt-6">
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors"
              >
                <MessageCircle size={20} />
                <span>Text us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Choose AquaFix Pro?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing exceptional plumbing services with integrity and professionalism
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive plumbing solutions for residential and commercial properties
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                View All Services
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.comment}"</p>
                  <p className="font-semibold">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Plumbing Help Right Now?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Don't wait - call us for immediate assistance or schedule a convenient appointment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="tel:+1234567890">
                <Phone className="mr-2" size={20} />
                Emergency: (123) 456-7890
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/contact">
                Schedule Service
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};