import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DoctorCard } from "@/components/DoctorCard";
import { BookingForm } from "@/components/BookingForm";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Search, Filter } from "lucide-react";
import { User, Session } from '@supabase/supabase-js';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  bio: string;
  experience_years: number;
  consultation_fee: number;
  image_url?: string;
}

const Doctors = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [specializationFilter, setSpecializationFilter] = useState("all");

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

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [doctors, searchTerm, specializationFilter]);

  const fetchDoctors = async () => {
    try {
      const { data, error } = await supabase
        .from("doctors")
        .select("*")
        .eq("is_available", true)
        .order("name");

      if (error) throw error;
      setDoctors(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load doctors",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter(doctor => 
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (specializationFilter !== "all") {
      filtered = filtered.filter(doctor => 
        doctor.specialization.toLowerCase() === specializationFilter.toLowerCase()
      );
    }

    setFilteredDoctors(filtered);
  };

  const getUniqueSpecializations = () => {
    const specializations = [...new Set(doctors.map(doctor => doctor.specialization))];
    return specializations.sort();
  };

  const handleBookAppointment = (doctorId: string) => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to book an appointment",
        variant: "destructive",
      });
      return;
    }
    
    const doctor = doctors.find(d => d.id === doctorId);
    if (doctor) {
      setSelectedDoctor(doctor);
    }
  };

  const handleBookingSubmit = async (appointmentData: {
    doctorId: string;
    date: Date;
    time: string;
    notes: string;
  }) => {
    try {
      // Create appointment with pending payment status
      const { data: appointment, error } = await supabase
        .from("appointments")
        .insert({
          user_id: user!.id,
          doctor_id: appointmentData.doctorId,
          appointment_date: appointmentData.date.toISOString().split('T')[0],
          appointment_time: appointmentData.time,
          notes: appointmentData.notes,
          status: 'pending',
          payment_status: 'pending'
        })
        .select()
        .single();

      if (error) throw error;

      // Here we would integrate payment processing
      // For now, we'll simulate payment success
      toast({
        title: "Appointment booked!",
        description: "Redirecting to payment...",
      });

      // Simulate payment redirect
      setTimeout(() => {
        toast({
          title: "Payment successful!",
          description: "Your appointment has been confirmed. You will receive SMS and email notifications shortly.",
        });
        setSelectedDoctor(null);
      }, 2000);

    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (selectedDoctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto py-8 px-4">
          <BookingForm 
            doctor={selectedDoctor}
            onBook={handleBookingSubmit}
            onCancel={() => setSelectedDoctor(null)}
          />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-primary/5">
      <Navbar />
      
      {/* Header Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-medical-blue bg-clip-text text-transparent mb-4">
            Our Doctors
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet our team of experienced healthcare professionals dedicated to providing you with the best medical care.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 bg-gradient-to-r from-primary/5 to-primary-glow/5">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search doctors by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  {getUniqueSpecializations().map((specialization) => (
                    <SelectItem key={specialization} value={specialization.toLowerCase()}>
                      {specialization}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : filteredDoctors.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                {searchTerm || specializationFilter !== "all" 
                  ? "No doctors found matching your criteria. Try adjusting your search or filters."
                  : "No doctors available at the moment."
                }
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  onBookAppointment={handleBookAppointment}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;