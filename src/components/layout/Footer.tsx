import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">Bella Beauty</h3>
            <p className="text-muted-foreground mb-4">
              Professional beauty salon with over 10 years of experience. 
              Licensed stylists and premium treatments.
            </p>
            <p className="text-sm text-muted-foreground">
              License #BS123456
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-muted-foreground">Hair Styling</li>
              <li className="text-muted-foreground">Nail Services</li>
              <li className="text-muted-foreground">Facials & Skincare</li>
              <li className="text-muted-foreground">Makeup Services</li>
              <li className="text-muted-foreground">Bridal Packages</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-primary" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary">
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-primary" />
                <a href="mailto:hello@bellabeauty.com" className="text-muted-foreground hover:text-primary">
                  hello@bellabeauty.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-primary mt-1" />
                <span className="text-muted-foreground">
                  123 Main Street<br />
                  City, State 12345
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock size={16} className="text-primary mt-1" />
                <div className="text-muted-foreground">
                  <div>Mon-Sat: 9AM-7PM</div>
                  <div>Sunday: 10AM-5PM</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle size={16} className="text-primary" />
                <a 
                  href="https://wa.me/1234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; 2024 Bella Beauty Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};