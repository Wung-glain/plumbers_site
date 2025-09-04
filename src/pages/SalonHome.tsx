import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { Star, Sparkles, Heart, Crown } from "lucide-react";

const carouselImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Professional Hair Styling"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Nail Art and Manicure"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Skincare and Facial Treatment"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Professional Makeup"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Bridal Hair and Makeup"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1562322140-8198e47a5595?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Hair Color and Highlights"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "Absolutely love coming here! The staff is so professional and my hair always looks amazing. Best salon in town!",
    rating: 5
  },
  {
    name: "Emily Chen",
    text: "The bridal package was perfect for my wedding day. They made me feel like a princess. Highly recommend!",
    rating: 5
  },
  {
    name: "Maria Rodriguez",
    text: "Great service, clean environment, and reasonable prices. My nails have never looked better!",
    rating: 5
  }
];

export const SalonHome = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative">
        <HeroCarousel images={carouselImages} autoPlay={true} autoPlayInterval={4000} />
        
        {/* Hero Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Look Your Best, <span className="text-accent">Every Day</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Professional beauty services with a personal touch
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="tel:+1234567890">Call Now</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From hair styling to skincare, we offer a complete range of beauty services 
              to help you look and feel your absolute best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Hair Styling</h3>
                <p className="text-sm text-muted-foreground">Cuts, colors, treatments, and special occasion styling</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Nail Services</h3>
                <p className="text-sm text-muted-foreground">Manicures, pedicures, nail art, and gel applications</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Skincare</h3>
                <p className="text-sm text-muted-foreground">Facials, treatments, and personalized skincare routines</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Makeup</h3>
                <p className="text-sm text-muted-foreground">Special events, bridal, and makeup lessons</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground">Don't just take our word for it</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-semibold">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Look?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your appointment today and let our expert team pamper you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <a href="tel:+1234567890">Call (123) 456-7890</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Book Online
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};