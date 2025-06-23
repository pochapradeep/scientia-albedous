import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

interface UpcomingEventCardProps {
  event: {
    id: number;
    title: string;
    description: string;
    startDate: string;
    location?: string;
    maxParticipants?: number;
    currentParticipants: number;
    isRegistered?: boolean;
  };
  onRegister?: (eventId: number) => void;
}

export default function UpcomingEventCard({ event, onRegister }: UpcomingEventCardProps) {
  const eventDate = new Date(event.startDate);
  const now = new Date();
  const daysUntil = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  return (
    <Card className="border-l-4 border-l-primary">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-slate-900 mb-2">{event.title}</h3>
            <p className="text-sm text-slate-600 mb-4">{event.description}</p>
            
            <div className="space-y-2">
              <div className="flex items-center text-sm text-slate-600">
                <Calendar className="w-4 h-4 mr-2" />
                <span>
                  {eventDate.toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
                <span className="ml-2 px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                  {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                </span>
              </div>
              
              {event.location && (
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{event.location}</span>
                </div>
              )}
              
              {event.maxParticipants && (
                <div className="flex items-center text-sm text-slate-600">
                  <Users className="w-4 h-4 mr-2" />
                  <span>{event.currentParticipants}/{event.maxParticipants} registered</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="ml-4">
            {event.isRegistered ? (
              <Button disabled className="bg-green-100 text-green-800 hover:bg-green-100">
                Registered ✓
              </Button>
            ) : (
              <Button 
                onClick={() => onRegister?.(event.id)}
                className="bg-primary hover:bg-primary/90"
              >
                Register Now
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}