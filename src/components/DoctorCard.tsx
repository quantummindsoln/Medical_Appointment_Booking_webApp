import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Star, DollarSign } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  bio: string;
  experience_years: number;
  consultation_fee: number;
  image_url?: string;
}

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctorId: string) => void;
}

export const DoctorCard = ({ doctor, onBookAppointment }: DoctorCardProps) => {
  const initials = doctor.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="h-full transition-all duration-300 hover:shadow-[var(--shadow-medical)] hover:-translate-y-1">
      <CardHeader className="text-center pb-4">
        <Avatar className="w-24 h-24 mx-auto border-2 border-primary/20">
          <AvatarImage src={doctor.image_url} alt={doctor.name} />
          <AvatarFallback className="text-xl font-semibold bg-gradient-to-br from-primary/10 to-primary/20">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">{doctor.name}</h3>
          <Badge variant="secondary" className="text-sm">
            {doctor.specialization}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {doctor.bio}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{doctor.experience_years} years exp.</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-foreground font-medium">4.8</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-primary font-semibold">
          <DollarSign className="w-4 h-4" />
          <span>${(doctor.consultation_fee / 100).toFixed(2)} consultation</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          onClick={() => onBookAppointment(doctor.id)}
          className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-[var(--shadow-medical)] transition-all duration-300"
        >
          Book Appointment
        </Button>
      </CardFooter>
    </Card>
  );
};