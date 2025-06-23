import { useQuery } from "@tanstack/react-query";
import { Calendar, Trophy, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UpcomingEvent } from "@/lib/types";

export default function UpcomingEvents() {
  const { data: events } = useQuery<UpcomingEvent[]>({
    queryKey: ["/api/events"],
  });

  // Mock data for demo
  const mockEvents = [
    {
      id: 1,
      title: "National Renewable Energy Olympiad",
      description: "Compete with students nationwide in renewable energy knowledge and win scholarships.",
      type: "olympiad",
      startDate: "2024-02-15",
      endDate: "2024-03-15",
      registrationEndDate: "2024-01-31",
      maxParticipants: 5000,
      currentParticipants: 2150,
      isOnline: true,
      prizes: "Scholarships up to ₹1L",
      status: "upcoming",
      isRegistered: false,
    },
    {
      id: 2,
      title: "Green Hydrogen Summer Lab",
      description: "Hands-on workshop on hydrogen production at IIT Gandhinagar. Build real projects!",
      type: "workshop",
      startDate: "2024-05-15",
      endDate: "2024-05-25",
      registrationEndDate: "2024-04-30",
      maxParticipants: 100,
      currentParticipants: 45,
      location: "IIT Gandhinagar",
      isOnline: false,
      status: "upcoming",
      isRegistered: false,
    },
  ];

  const eventsToShow = events || mockEvents;

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Upcoming Events</h2>
            <p className="text-slate-600">Don't miss these opportunities</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eventsToShow.map((event) => (
            <Card 
              key={event.id}
              className={`${
                event.type === 'olympiad' 
                  ? 'bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/20'
                  : 'bg-gradient-to-br from-accent/10 to-warning/10 border-accent/20'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    event.type === 'olympiad' 
                      ? 'bg-secondary/20 text-secondary'
                      : 'bg-accent/20 text-accent'
                  }`}>
                    {event.type === 'olympiad' ? (
                      <Trophy className="w-6 h-6" />
                    ) : (
                      <Award className="w-6 h-6" />
                    )}
                  </div>
                  <Badge className={
                    event.type === 'olympiad' 
                      ? 'bg-secondary/10 text-secondary hover:bg-secondary/20'
                      : 'bg-warning/20 text-warning hover:bg-warning/30'
                  }>
                    {event.type === 'olympiad' ? 'Registration Open' : 'Limited Seats'}
                  </Badge>
                </div>
                
                <h3 className="font-bold text-lg text-slate-900 mb-2">{event.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{event.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-slate-600">
                    <Calendar className={`w-4 h-4 mr-2 ${
                      event.type === 'olympiad' ? 'text-secondary' : 'text-accent'
                    }`} />
                    <span>
                      {event.registrationEndDate 
                        ? `Registration: ${new Date(event.registrationEndDate).toLocaleDateString()}`
                        : `${new Date(event.startDate).toLocaleDateString()} - ${new Date(event.endDate).toLocaleDateString()}`
                      }
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    {event.type === 'olympiad' ? (
                      <>
                        <Trophy className="w-4 h-4 mr-2 text-secondary" />
                        <span>Prizes: {event.prizes}</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4 mr-2 text-accent" />
                        <span>{event.currentParticipants}/{event.maxParticipants} seats filled</span>
                      </>
                    )}
                  </div>
                </div>
                
                <Button 
                  className={`w-full ${
                    event.type === 'olympiad'
                      ? 'bg-secondary text-white hover:bg-secondary/90'
                      : 'bg-accent text-white hover:bg-accent/90'
                  }`}
                >
                  {event.type === 'olympiad' ? 'Register Now' : 'Apply for Workshop'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
