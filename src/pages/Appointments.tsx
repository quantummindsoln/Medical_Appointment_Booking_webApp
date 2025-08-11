import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Calendar, Clock, User, FileText, CreditCard, Phone } from "lucide-react";
import { User as SupabaseUser, Session } from '@supabase/supabase-js';
import { format } from "date-fns";

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  payment_status: string;
  notes?: string;
  created_at: string;
  doctors: {
    id: string;
    name: string;
    specialization: string;
    consultation_fee: number;
  };
}

const Appointments = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const fetchAppointments = async () => {
    try {
      const { data, error } = await supabase
        .from("appointments")
        .select(`
          *,
          doctors (
            id,
            name,
            specialization,
            consultation_fee
          )
        `)
        .eq("user_id", user!.id)
        .order("appointment_date", { ascending: false });

      if (error) throw error;
      setAppointments(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load appointments",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      const { error } = await supabase
        .from("appointments")
        .update({ status: 'cancelled' })
        .eq("id", appointmentId);

      if (error) throw error;

      toast({
        title: "Appointment cancelled",
        description: "Your appointment has been successfully cancelled.",
      });

      fetchAppointments();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-primary/5">
        <Navbar />
        <div className="container mx-auto py-16 px-4 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Please Sign In</h1>
          <p className="text-muted-foreground">You need to be signed in to view your appointments.</p>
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
            My Appointments
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            View and manage all your scheduled medical appointments in one place.
          </p>
        </div>
      </section>

      {/* Appointments List */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-48 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : appointments.length === 0 ? (
            <Card className="shadow-lg">
              <CardContent className="p-12 text-center">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-foreground mb-4">No Appointments Yet</h3>
                <p className="text-muted-foreground mb-6">
                  You haven't booked any appointments yet. Browse our doctors and schedule your first consultation.
                </p>
                <Button className="bg-gradient-to-r from-primary to-primary-glow">
                  Browse Doctors
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {appointments.map((appointment) => (
                <Card key={appointment.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <CardTitle className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">Dr. {appointment.doctors.name}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.doctors.specialization}</p>
                        </div>
                      </CardTitle>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(appointment.status)}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </Badge>
                        <Badge className={getPaymentStatusColor(appointment.payment_status)}>
                          {appointment.payment_status.charAt(0).toUpperCase() + appointment.payment_status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm">
                          {format(new Date(appointment.appointment_date), 'EEEE, MMMM d, yyyy')}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm">{appointment.appointment_time}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-4 h-4 text-primary" />
                        <span className="text-sm">
                          ${(appointment.doctors.consultation_fee / 100).toFixed(2)} consultation fee
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          Booked on {format(new Date(appointment.created_at), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>

                    {appointment.notes && (
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="flex items-start gap-3">
                          <FileText className="w-4 h-4 text-primary mt-0.5" />
                          <div>
                            <h4 className="text-sm font-medium mb-1">Additional Notes</h4>
                            <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {appointment.status === 'pending' && (
                      <div className="flex gap-3 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancelAppointment(appointment.id)}
                          className="text-destructive border-destructive hover:bg-destructive hover:text-white"
                        >
                          Cancel Appointment
                        </Button>
                        {appointment.payment_status === 'pending' && (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-primary to-primary-glow"
                          >
                            Complete Payment
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Appointments;