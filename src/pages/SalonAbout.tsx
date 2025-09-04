import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Heart, Sparkles } from "lucide-react";

export const SalonAbout = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Bella Beauty</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Where beauty meets expertise, and every client leaves feeling confident and radiant
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Bella Beauty Salon Interior" 
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 2014, Bella Beauty has been a cornerstone of the local community, 
              providing exceptional beauty services with a personal touch. Our team of 
              experienced stylists and beauty professionals are passionate about helping 
              you look and feel your absolute best.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe that beauty is not just about appearance—it's about confidence, 
              self-expression, and feeling comfortable in your own skin. That's why we 
              take the time to understand each client's unique needs and preferences.
            </p>
            
            <div className="flex flex-wrap gap-2 mt-6">
              <Badge variant="secondary">Licensed Professionals</Badge>
              <Badge variant="secondary">10+ Years Experience</Badge>
              <Badge variant="secondary">Premium Products</Badge>
              <Badge variant="secondary">Personalized Service</Badge>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Expert Team</h3>
                <p className="text-sm text-muted-foreground">
                  Licensed and certified beauty professionals with years of experience
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Premium Products</h3>
                <p className="text-sm text-muted-foreground">
                  We use only the finest, professional-grade beauty products
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Personal Care</h3>
                <p className="text-sm text-muted-foreground">
                  Customized treatments tailored to your individual needs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Client Focused</h3>
                <p className="text-sm text-muted-foreground">
                  Your satisfaction and comfort are our top priorities
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1594824475555-87a5b521b282?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                  alt="Bella Martinez - Owner & Master Stylist" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold mb-1">Bella Martinez</h3>
                <p className="text-primary text-sm mb-3">Owner & Master Stylist</p>
                <p className="text-sm text-muted-foreground">
                  With over 15 years of experience, Bella specializes in color techniques and bridal styling.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1558618666-fdcd5c2cd6d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                  alt="Sofia Rodriguez - Senior Stylist" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold mb-1">Sofia Rodriguez</h3>
                <p className="text-primary text-sm mb-3">Senior Stylist</p>
                <p className="text-sm text-muted-foreground">
                  Expert in modern cuts and styling techniques, Sofia brings creativity to every appointment.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
                  alt="Amanda Kim - Nail Technician & Esthetician" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold mb-1">Amanda Kim</h3>
                <p className="text-primary text-sm mb-3">Nail Tech & Esthetician</p>
                <p className="text-sm text-muted-foreground">
                  Specializing in nail art and skincare, Amanda ensures every detail is perfect.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-secondary/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Certifications & Training</h2>
          <p className="text-muted-foreground mb-6">
            Our team stays current with the latest beauty trends and techniques through continuous education
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">Aveda Certified</Badge>
            <Badge variant="outline" className="px-4 py-2">L'Oréal Professional</Badge>
            <Badge variant="outline" className="px-4 py-2">Redken Certified</Badge>
            <Badge variant="outline" className="px-4 py-2">OPI Certified</Badge>
            <Badge variant="outline" className="px-4 py-2">Dermalogica Trained</Badge>
          </div>
        </div>
      </div>
    </div>
  );
};