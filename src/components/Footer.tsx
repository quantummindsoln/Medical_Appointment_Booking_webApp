import { Link } from "react-router-dom";
import { Stethoscope, Phone, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-primary/5 to-primary-glow/5 border-t overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-full blur-xl animate-floating"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-lg animate-floating" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 py-12 relative">
        {/* Company Info & Links */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Logo & Description */}
          <div className="text-center space-y-4 animate-fade-in">
            <div className="flex items-center justify-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-primary/25">
                <Stethoscope className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">MediCare</h3>
                <p className="text-sm text-muted-foreground">Healthcare Booking</p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm leading-relaxed hover:text-foreground transition-colors">
              Your trusted healthcare partner, connecting you with experienced doctors 
              and providing quality medical care when you need it most.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="space-y-3 animate-fade-in hover:scale-105 transition-all duration-300 p-4 rounded-lg hover:bg-primary/5 hover:shadow-lg" style={{animationDelay: '0.1s'}}>
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                Contact Information
              </h4>
              <div className="space-y-2">
                <a 
                  href="tel:+15551234567" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
                >
                  <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span>+1 (555) 123-4567</span>
                </a>
                <a 
                  href="mailto:support@medicare.com" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
                >
                  <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span>support@medicare.com</span>
                </a>
                <a 
                  href="https://maps.google.com/?q=123+Healthcare+Ave,+Medical+City,+MC+12345" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
                >
                  <MapPin className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span>123 Healthcare Ave, Medical City, MC 12345</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3 animate-fade-in hover:scale-105 transition-all duration-300 p-4 rounded-lg hover:bg-primary/5 hover:shadow-lg" style={{animationDelay: '0.2s'}}>
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                Quick Links
              </h4>
              <div className="space-y-2">
                <Link to="/about" className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-2 hover:font-medium">
                  About Us
                </Link>
                <Link to="/doctors" className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-2 hover:font-medium">
                  Our Doctors
                </Link>
                <Link to="/contact" className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-2 hover:font-medium">
                  Contact Us
                </Link>
                <Link to="/profile" className="block text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-2 hover:font-medium">
                  Profile
                </Link>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-3 animate-fade-in hover:scale-105 transition-all duration-300 p-4 rounded-lg hover:bg-primary/5 hover:shadow-lg" style={{animationDelay: '0.3s'}}>
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-glow rounded-full animate-pulse"></div>
                Services
              </h4>
              <div className="space-y-2">
                <div className="block text-muted-foreground hover:text-foreground transition-colors cursor-default">General Consultation</div>
                <div className="block text-muted-foreground hover:text-foreground transition-colors cursor-default">Specialist Care</div>
                <div className="block text-muted-foreground hover:text-foreground transition-colors cursor-default">Emergency Services</div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t text-center animate-fade-in" style={{animationDelay: '0.4s'}}>
          <p className="text-muted-foreground hover:text-foreground transition-colors cursor-default">
            © 2024 <span className="font-semibold text-primary">MediCare</span> Healthcare Booking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};