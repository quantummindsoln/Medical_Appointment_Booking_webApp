import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Clock, User } from "lucide-react";
import { format } from "date-fns";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  consultation_fee: number;
}

interface BookingFormProps {
  doctor: Doctor;
  onBook: (appointmentData: {
    doctorId: string;
    date: Date;
    time: string;
    notes: string;
  }) => void;
  onCancel: () => void;
}

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"
];

export const BookingForm = ({ doctor, onBook, onCancel }: BookingFormProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;

    onBook({
      doctorId: doctor.id,
      date: selectedDate,
      time: selectedTime,
      notes
    });
  };

  const isWeekday = (date: Date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6; // Not Sunday (0) or Saturday (6)
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-[var(--shadow-card)]">
      <CardHeader className="text-center border-b bg-gradient-to-r from-primary/5 to-primary-glow/5">
        <CardTitle className="flex items-center justify-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Book Appointment with {doctor.name}
        </CardTitle>
        <p className="text-muted-foreground">{doctor.specialization}</p>
        <p className="text-lg font-semibold text-primary">
          ${(doctor.consultation_fee / 100).toFixed(2)} consultation fee
        </p>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4" />
                Select Date
              </Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => 
                  date < new Date() || !isWeekday(date)
                }
                className="rounded-md border shadow-sm"
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Select Time
                </Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose appointment time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="notes">Additional Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Describe your symptoms or concerns..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!selectedDate || !selectedTime}
              className="flex-1 bg-gradient-to-r from-primary to-primary-glow"
            >
              Book Appointment
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};