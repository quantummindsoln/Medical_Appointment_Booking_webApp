import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Profile = () => {
  useEffect(() => {
    document.title = "Profile | MediCare Healthcare Booking";
    const metaDesc = "Manage your personal profile and health details on MediCare.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', metaDesc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);
  }, []);

  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    phone: "",
    emergencyContact: "",
    emergencyPhone: "",
    bloodGroup: "",
    height: "",
    weight: "",
    allergies: "",
    chronicConditions: "",
    currentMedications: "",
    previousSurgeries: "",
    familyMedicalHistory: "",
    lifestyleHabits: "",
  });
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Get current user and load their health profile
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      
      if (user) {
        // Load existing health profile
        const { data: profile } = await supabase
          .from("health_profiles")
          .select("*")
          .eq("user_id", user.id)
          .maybeSingle();
        
        if (profile) {
          setForm({
            fullName: profile.full_name || "",
            age: profile.age?.toString() || "",
            gender: profile.gender || "",
            phone: profile.phone || "",
            emergencyContact: profile.emergency_contact || "",
            emergencyPhone: profile.emergency_phone || "",
            bloodGroup: profile.blood_group || "",
            height: profile.height || "",
            weight: profile.weight || "",
            allergies: profile.allergies || "",
            chronicConditions: profile.chronic_conditions || "",
            currentMedications: profile.current_medications || "",
            previousSurgeries: profile.previous_surgeries || "",
            familyMedicalHistory: profile.family_medical_history || "",
            lifestyleHabits: profile.lifestyle_habits || "",
          });
        }
      }
    };
    
    getUser();
  }, []);

  const onChange = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to save your profile",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      const { error } = await supabase
        .from("health_profiles")
        .upsert({
          user_id: user.id,
          full_name: form.fullName,
          age: form.age ? parseInt(form.age) : null,
          gender: form.gender,
          phone: form.phone,
          emergency_contact: form.emergencyContact,
          emergency_phone: form.emergencyPhone,
          blood_group: form.bloodGroup,
          height: form.height,
          weight: form.weight,
          allergies: form.allergies,
          chronic_conditions: form.chronicConditions,
          current_medications: form.currentMedications,
          previous_surgeries: form.previousSurgeries,
          family_medical_history: form.familyMedicalHistory,
          lifestyle_habits: form.lifestyleHabits,
        });

      if (error) throw error;

      toast({
        title: "Profile saved successfully",
        description: "Your health profile has been updated in the database.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-primary/5">
      <Navbar />

      <main className="py-16 px-4">
        <div className="container mx-auto">
          <header className="text-center max-w-3xl mx-auto mb-10 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-medical-blue bg-clip-text text-transparent mb-3">
              Patient Profile
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your personal record and health information securely.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="shadow-lg animate-fade-in">
              <CardHeader>
                <CardTitle className="text-2xl">Personal Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={form.fullName} onChange={(e) => onChange('fullName', e.target.value)} placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" value={form.age} onChange={(e) => onChange('age', e.target.value)} placeholder="30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select value={form.gender} onValueChange={(v) => onChange('gender', v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="+1 555 123 4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">Emergency Contact</Label>
                    <Input id="emergencyContact" value={form.emergencyContact} onChange={(e) => onChange('emergencyContact', e.target.value)} placeholder="Contact Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Emergency Phone</Label>
                    <Input id="emergencyPhone" value={form.emergencyPhone} onChange={(e) => onChange('emergencyPhone', e.target.value)} placeholder="+1 555 987 6543" />
                  </div>
                  <div className="space-y-2">
                    <Label>Blood Group</Label>
                    <Select value={form.bloodGroup} onValueChange={(v) => onChange('bloodGroup', v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((g) => (
                          <SelectItem key={g} value={g}>{g}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height</Label>
                    <Input id="height" value={form.height} onChange={(e) => onChange('height', e.target.value)} placeholder="e.g., 5'8 or 173 cm" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <Input id="weight" value={form.weight} onChange={(e) => onChange('weight', e.target.value)} placeholder="e.g., 70 kg or 154 lbs" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg animate-fade-in">
              <CardHeader>
                <CardTitle className="text-2xl">Health Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="allergies">Allergies</Label>
                    <Textarea id="allergies" value={form.allergies} onChange={(e) => onChange('allergies', e.target.value)} placeholder="e.g., Penicillin, Nuts, Dairy" className="min-h-[80px]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="chronicConditions">Chronic Conditions</Label>
                    <Textarea id="chronicConditions" value={form.chronicConditions} onChange={(e) => onChange('chronicConditions', e.target.value)} placeholder="e.g., Hypertension, Diabetes, Asthma" className="min-h-[80px]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentMedications">Current Medications</Label>
                    <Textarea id="currentMedications" value={form.currentMedications} onChange={(e) => onChange('currentMedications', e.target.value)} placeholder="e.g., Metformin 500mg daily, Lisinopril 10mg" className="min-h-[80px]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="previousSurgeries">Previous Surgeries</Label>
                    <Textarea id="previousSurgeries" value={form.previousSurgeries} onChange={(e) => onChange('previousSurgeries', e.target.value)} placeholder="e.g., Appendectomy (2018), Knee surgery (2020)" className="min-h-[80px]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="familyMedicalHistory">Family Medical History</Label>
                    <Textarea id="familyMedicalHistory" value={form.familyMedicalHistory} onChange={(e) => onChange('familyMedicalHistory', e.target.value)} placeholder="e.g., Father - Diabetes, Mother - Hypertension" className="min-h-[80px]" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lifestyleHabits">Lifestyle Habits</Label>
                    <Textarea id="lifestyleHabits" value={form.lifestyleHabits} onChange={(e) => onChange('lifestyleHabits', e.target.value)} placeholder="e.g., Non-smoker, Social drinker, Regular exercise" className="min-h-[80px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-6xl mx-auto mt-8 flex justify-end">
            <Button 
              onClick={onSubmit} 
              disabled={loading} 
              className="bg-gradient-to-r from-primary to-primary-glow hover-scale"
            >
              {loading ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
