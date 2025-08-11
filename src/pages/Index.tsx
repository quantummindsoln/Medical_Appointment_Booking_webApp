import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Calendar, Shield, Clock } from "lucide-react";
import { User, Session } from '@supabase/supabase-js';


const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-primary/5">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Wind Animation Background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Wind streams */}
          <div className="absolute top-1/4 left-0 w-32 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-wind-flow"></div>
          <div className="absolute top-1/2 right-0 w-40 h-1 bg-gradient-to-r from-transparent via-primary-glow/15 to-transparent animate-wind-flow-reverse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-3/4 left-0 w-28 h-1 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-wind-flow" style={{animationDelay: '8s'}}></div>
          <div className="absolute top-1/3 right-0 w-36 h-1 bg-gradient-to-r from-transparent via-primary-glow/25 to-transparent animate-wind-flow-reverse" style={{animationDelay: '5s'}}></div>
          
          {/* Floating particles */}
          <div className="absolute top-20 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-floating" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-32 right-1/3 w-1 h-1 bg-primary-glow/40 rounded-full animate-floating" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-primary/20 rounded-full animate-floating" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 right-1/4 w-2 h-2 bg-primary-glow/30 rounded-full animate-floating" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-6 animate-floating">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary-glow to-medical-blue bg-clip-text text-transparent">
              Book Your Healthcare Appointment
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Connect with experienced doctors and schedule appointments that fit your schedule. 
              Quality healthcare, simplified.
            </p>
            
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="flex items-center gap-3 text-muted-foreground animate-floating" style={{animationDelay: '0.5s'}}>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <span>Easy Scheduling</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground animate-floating" style={{animationDelay: '1s'}}>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground animate-floating" style={{animationDelay: '1.5s'}}>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <span>Quick Consultations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
