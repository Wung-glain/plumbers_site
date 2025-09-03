import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Users, 
  Award, 
  Shield, 
  Clock, 
  Phone,
  CheckCircle,
  Star,
  Wrench
} from "lucide-react";

const stats = [
  { number: "15+", label: "Years Experience" },
  { number: "5000+", label: "Happy Customers" },
  { number: "24/7", label: "Emergency Service" },
  { number: "100%", label: "Satisfaction Rate" }
];

const certifications = [
  "Licensed Plumbing Contractor",
  "Bonded & Insured",
  "EPA Certified",
  "OSHA Safety Trained",
  "Continuing Education Certified"
];

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in honest, transparent service with upfront pricing and no hidden fees."
  },
  {
    icon: Star,
    title: "Quality",
    description: "Every job is completed to the highest standards with attention to detail."
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We listen, understand, and deliver."
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "We show up on time, every time, and get the job done right the first time."
  }
];

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About AquaFix Pro
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your trusted local plumbing experts serving the community for over 15 years
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2009, AquaFix Pro started as a small family business with a simple mission: 
                  to provide honest, reliable plumbing services to our local community. What began as a 
                  one-person operation has grown into a trusted team of skilled professionals.
                </p>
                <p>
                  Over the years, we've built our reputation on quality workmanship, fair pricing, and 
                  exceptional customer service. We treat every home and business as if it were our own, 
                  ensuring that every job is completed to the highest standards.
                </p>
                <p>
                  Today, we're proud to be one of the most trusted plumbing companies in the area, 
                  but we haven't forgotten our roots. We remain committed to the personal service and 
                  attention to detail that made us who we are.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&h=400&fit=crop"
                alt="Professional plumber at work"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-primary/20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and define who we are as a company
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">
                Licensed & Certified
              </h2>
              <p className="text-muted-foreground mb-6">
                We maintain all necessary licenses and certifications to ensure we provide 
                the highest quality service while meeting all local regulations and safety standards.
              </p>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Licensed</h3>
                  <p className="text-sm text-muted-foreground">State License #PL123456</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Insured</h3>
                  <p className="text-sm text-muted-foreground">Fully bonded & insured</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Wrench className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Experienced</h3>
                  <p className="text-sm text-muted-foreground">15+ years in business</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Available</h3>
                  <p className="text-sm text-muted-foreground">24/7 emergency service</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience the AquaFix Pro Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for reliable, professional plumbing services you can trust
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
                Get Free Estimate
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};