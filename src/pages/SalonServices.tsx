import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Scissors, 
  Palette, 
  Sparkles, 
  Heart, 
  Crown, 
  Star,
  Eye,
  Flower,
  Zap,
  Brush
} from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Hair Cuts & Styling",
    description: "Professional cuts, blowouts, and styling for all hair types",
    price: "Starting at $45",
    features: ["Consultation", "Wash & Cut", "Style", "Product Recommendation"]
  },
  {
    icon: Palette,
    title: "Hair Color",
    description: "Full color, highlights, lowlights, and color correction",
    price: "Starting at $75",
    features: ["Color Consultation", "Professional Application", "Gloss Treatment", "Style Finish"]
  },
  {
    icon: Crown,
    title: "Bridal Services",
    description: "Complete bridal packages for your special day",
    price: "Starting at $200",
    features: ["Trial Session", "Wedding Day Service", "Hair & Makeup", "Touch-up Kit"]
  },
  {
    icon: Heart,
    title: "Manicures",
    description: "Classic and gel manicures with nail art options",
    price: "Starting at $25",
    features: ["Nail Shaping", "Cuticle Care", "Polish Application", "Hand Massage"]
  },
  {
    icon: Star,
    title: "Pedicures",
    description: "Relaxing pedicures with luxury treatments",
    price: "Starting at $35",
    features: ["Foot Soak", "Callus Removal", "Nail Care", "Foot Massage"]
  },
  {
    icon: Sparkles,
    title: "Facials",
    description: "Customized facial treatments for all skin types",
    price: "Starting at $60",
    features: ["Skin Analysis", "Deep Cleansing", "Extraction", "Moisturizing"]
  },
  {
    icon: Eye,
    title: "Eyebrow Services",
    description: "Shaping, tinting, and microblading",
    price: "Starting at $20",
    features: ["Consultation", "Professional Shaping", "Tinting Options", "Aftercare"]
  },
  {
    icon: Brush,
    title: "Makeup Services",
    description: "Professional makeup for special events",
    price: "Starting at $50",
    features: ["Consultation", "Application", "Touch-up", "Product Tips"]
  },
  {
    icon: Zap,
    title: "Hair Treatments",
    description: "Deep conditioning and repair treatments",
    price: "Starting at $40",
    features: ["Hair Analysis", "Treatment Application", "Massage", "Style Finish"]
  },
  {
    icon: Flower,
    title: "Waxing Services",
    description: "Professional hair removal services",
    price: "Starting at $15",
    features: ["Consultation", "Pre-treatment", "Professional Waxing", "Aftercare"]
  }
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1562322140-8198e47a5595?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Beautiful hair color transformation"
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Professional nail art design"
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Flawless makeup application"
  },
  {
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Relaxing facial treatment"
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Elegant bridal hairstyle"
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Professional hair styling"
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Eyebrow shaping and tinting"
  },
  {
    src: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    alt: "Luxury pedicure service"
  }
];

export const SalonServices = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our comprehensive range of beauty services designed to enhance your natural beauty
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow h-full">
                <CardHeader className="text-center">
                  <IconComponent className="w-12 h-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <Badge variant="secondary" className="w-fit mx-auto">
                    {service.price}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-center">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Star className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-4">
                    Book This Service
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Work Gallery</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a look at some of our recent work and see the transformations we've created for our clients
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-sm font-medium text-center px-4">
                    {image.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Packages */}
        <div className="bg-secondary/30 rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Special Packages</h2>
            <p className="text-muted-foreground">
              Save money with our specially curated service packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Bridal Package</CardTitle>
                <Badge variant="secondary">Save $50</Badge>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">Complete bridal beauty package</p>
                <ul className="text-sm space-y-1">
                  <li>• Trial session (hair & makeup)</li>
                  <li>• Wedding day service</li>
                  <li>• Touch-up kit</li>
                  <li>• Bridal manicure</li>
                </ul>
                <div className="text-2xl font-bold text-primary">$300</div>
                <Button className="w-full">Book Package</Button>
              </CardContent>
            </Card>

            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Pamper Package</CardTitle>
                <Badge variant="secondary">Save $30</Badge>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">Full day of relaxation</p>
                <ul className="text-sm space-y-1">
                  <li>• Custom facial</li>
                  <li>• Manicure & pedicure</li>
                  <li>• Hair treatment</li>
                  <li>• Eyebrow shaping</li>
                </ul>
                <div className="text-2xl font-bold text-primary">$150</div>
                <Button className="w-full">Book Package</Button>
              </CardContent>
            </Card>

            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Monthly Maintenance</CardTitle>
                <Badge variant="secondary">Save $40</Badge>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">Keep your look fresh all month</p>
                <ul className="text-sm space-y-1">
                  <li>• Hair cut & style</li>
                  <li>• Eyebrow maintenance</li>
                  <li>• Basic facial</li>
                  <li>• Nail maintenance</li>
                </ul>
                <div className="text-2xl font-bold text-primary">$120</div>
                <Button className="w-full">Book Package</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};