import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Stethoscope, LogOut, Menu, X, ChevronDown } from "lucide-react";
import { User, Session } from '@supabase/supabase-js';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });
    }
  };

  const isActiveRoute = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MediCare</h1>
              <p className="text-sm text-muted-foreground">Healthcare Booking</p>
            </div>
          </Link>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Welcome, {user.email}
                </span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleSignOut}
                  className="flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link to="/auth">
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 hover-scale" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Hamburger Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center p-2 hover:bg-accent transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

        </div>

        {/* Left Sliding Menu */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Sliding Menu */}
            <div className="fixed right-0 top-0 h-full w-80 bg-background/80 backdrop-blur-sm border-l border-border shadow-2xl z-50 animate-slide-in-right">
              <div className="p-6 bg-card rounded-lg m-2">
                {/* Menu Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">MediCare</h2>
                      <p className="text-xs text-muted-foreground">Healthcare Booking</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:bg-accent"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-2">
                  <Link
                    to="/"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                      isActiveRoute("/") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🏠 Home
                  </Link>
                  
                  <Link
                    to="/about"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                      isActiveRoute("/about") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    ℹ️ About Us
                  </Link>
                  
                  <Link
                    to="/doctors"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                      isActiveRoute("/doctors") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    👨‍⚕️ Doctors
                  </Link>
                  
                  <Link
                    to="/profile"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                      isActiveRoute("/profile") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    👤 Profile
                  </Link>
                  
                  {user && (
                    <Link
                      to="/appointments"
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                        isActiveRoute("/appointments") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      📅 My Appointments
                    </Link>
                  )}
                  
                  <Link
                    to="/contact"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gradient-to-r hover:from-primary/20 hover:to-primary-glow/20 hover:shadow-md hover:text-white ${
                      isActiveRoute("/contact") ? "bg-gradient-to-r from-primary/30 to-primary-glow/30 text-white shadow-md" : "text-foreground hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    📞 Contact Us
                  </Link>
                </nav>

                {/* User Section */}
                {user && (
                  <div className="mt-8 pt-6 border-t">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-accent/50">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold text-white">
                          {user.email?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {user.email}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Signed in
                        </p>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-2 w-full mt-3 hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};