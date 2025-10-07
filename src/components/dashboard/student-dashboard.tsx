import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { EventCard } from "../events/event-card";
import { toast } from "sonner@2.0.3";
import {
  Calendar,
  Star,
  Bell,
  Download,
  MapPin,
  Clock,
  Users,
  Building2,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface StudentDashboardProps {
  user: any;
  activeTab: string;
}

export function StudentDashboard({ user, activeTab }: StudentDashboardProps) {
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [collegeEvents, setCollegeEvents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockEvents = [
      {
        id: "1",
        title: "Annual Tech Symposium 2024",
        description: "Join us for the biggest technology event of the year featuring industry experts, workshops, and networking opportunities.",
        date: "2024-11-15",
        time: "09:00",
        venue: "Main Auditorium",
        maxParticipants: 500,
        registeredCount: 234,
        organizer: "Computer Science Department",
        category: "technical",
        status: "upcoming",
        eventType: "internal",
        image: "https://images.unsplash.com/photo-1687709644302-8eceed73f2dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZXh0ZXJuYWwlMjBldmVudHMlMjBpbnRlciUyMHVuaXZlcnNpdHl8ZW58MXx8fHwxNzU5NzY4MzIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      {
        id: "2",
        title: "Cultural Night 2024",
        description: "Celebrate diversity and creativity with performances, food, and cultural exhibitions from around the world.",
        date: "2024-11-20",
        time: "18:00",
        venue: "Sports Complex",
        maxParticipants: 800,
        registeredCount: 456,
        organizer: "Student Affairs",
        category: "cultural",
        status: "upcoming",
        eventType: "internal"
      },
      {
        id: "3",
        title: "AI Workshop Series",
        description: "Learn about the latest developments in artificial intelligence and machine learning from industry professionals.",
        date: "2024-11-25",
        time: "14:00",
        venue: "Lab Complex",
        maxParticipants: 50,
        registeredCount: 48,
        organizer: "Dr. Sarah Johnson",
        category: "workshop",
        status: "upcoming",
        eventType: "internal"
      },
      {
        id: "6",
        title: "Research Paper Presentation",
        description: "Present your research findings to faculty and peers in this academic showcase.",
        date: "2024-11-18",
        time: "15:00",
        venue: "Conference Hall B",
        maxParticipants: 80,
        registeredCount: 23,
        organizer: "Research Department",
        category: "academic",
        status: "upcoming",
        eventType: "internal"
      }
    ];

    const mockRegisteredEvents = [
      {
        id: "4",
        title: "Programming Competition",
        description: "Test your coding skills in this competitive programming event.",
        date: "2024-11-10",
        time: "10:00",
        venue: "Conference Hall A",
        maxParticipants: 100,
        registeredCount: 67,
        organizer: "Coding Club",
        category: "competition",
        status: "upcoming",
        eventType: "internal",
        isRegistered: true,
        ticketId: "TKT-PROG2024001",
        registrationDate: "2024-11-01T10:30:00Z"
      },
      {
        id: "7",
        title: "Robotics Workshop",
        description: "Hands-on robotics workshop with industry professionals.",
        date: "2024-11-12",
        time: "14:00",
        venue: "Engineering Lab",
        maxParticipants: 30,
        registeredCount: 28,
        organizer: "Robotics Club",
        category: "workshop",
        status: "upcoming",
        eventType: "internal",
        isRegistered: true,
        ticketId: "TKT-ROBO2024002",
        registrationDate: "2024-10-28T14:20:00Z"
      },
      {
        id: "8",
        title: "Digital Marketing Seminar",
        description: "Learn the latest digital marketing strategies and tools.",
        date: "2024-10-25",
        time: "11:00",
        venue: "Business Hall",
        maxParticipants: 150,
        registeredCount: 142,
        organizer: "Marketing Department",
        category: "seminar",
        status: "completed",
        eventType: "internal",
        isRegistered: true,
        ticketId: "TKT-DIGI2024003",
        registrationDate: "2024-10-15T09:45:00Z"
      }
    ];

    const mockCollegeEvents = [
      {
        id: "5",
        title: "Inter-College Sports Meet",
        description: "Annual sports competition between colleges in the region.",
        date: "2024-12-01",
        time: "08:00",
        venue: "Regional Sports Complex",
        maxParticipants: 200,
        registeredCount: 89,
        organizer: "Regional Sports Committee",
        category: "sports",
        status: "upcoming",
        eventType: "external",
        collegeName: "Regional College Network"
      },
      {
        id: "9",
        title: "National Science Fair",
        description: "Showcase your scientific projects at the national level competition.",
        date: "2024-12-15",
        time: "09:00",
        venue: "National Exhibition Center",
        maxParticipants: 500,
        registeredCount: 234,
        organizer: "National Science Foundation",
        category: "academic",
        status: "upcoming",
        eventType: "external",
        collegeName: "National Science Foundation"
      },
      {
        id: "10",
        title: "Inter-University Debate Championship",
        description: "Compete with the best debaters from universities across the country.",
        date: "2024-11-30",
        time: "10:00",
        venue: "University Convention Center",
        maxParticipants: 64,
        registeredCount: 45,
        organizer: "University Debate League",
        category: "competition",
        status: "upcoming",
        eventType: "external",
        collegeName: "University Debate League"
      },
      {
        id: "11",
        title: "Tech Startup Expo",
        description: "Network with entrepreneurs and showcase your startup ideas.",
        date: "2024-12-10",
        time: "13:00",
        venue: "Innovation Hub",
        maxParticipants: 300,
        registeredCount: 178,
        organizer: "Startup Incubator Network",
        category: "technical",
        status: "upcoming",
        eventType: "external",
        collegeName: "Regional Innovation Network"
      }
    ];

    const mockNotifications = [
      {
        id: "1",
        title: "Registration Confirmed",
        message: "You have successfully registered for Programming Competition",
        type: "success",
        timestamp: "2024-11-01T10:30:00Z",
        read: false
      },
      {
        id: "2",
        title: "Event Reminder",
        message: "Programming Competition starts tomorrow at 10:00 AM",
        type: "info",
        timestamp: "2024-11-09T09:00:00Z",
        read: false
      },
      {
        id: "3",
        title: "Venue Change",
        message: "AI Workshop venue changed to Lab Complex Room 205",
        type: "warning",
        timestamp: "2024-11-05T14:00:00Z",
        read: true
      }
    ];

    setTimeout(() => {
      setEvents(mockEvents);
      setRegisteredEvents(mockRegisteredEvents);
      setCollegeEvents(mockCollegeEvents);
      setNotifications(mockNotifications);
      setLoading(false);
    }, 1000);
  }, []);

  const handleRegister = (eventId: string, registrationData?: any) => {
    if (registrationData) {
      // Process the detailed registration data
      console.log("Registration data:", registrationData);
      
      // Send email notification
      const emailMessage = `Dear ${registrationData.firstName} ${registrationData.lastName},\n\nYour registration for "${registrationData.eventTitle}" has been confirmed!\n\nTicket ID: ${registrationData.ticketId}\nEvent Date: ${new Date(registrationData.eventId).toLocaleDateString()}\n\nBest regards,\nEventHub Team`;
      
      // Send WhatsApp notification if allowed
      if (registrationData.allowWhatsappNotifications && registrationData.whatsappNumber) {
        const whatsappMessage = `🎉 Registration confirmed for ${registrationData.eventTitle}!\nTicket ID: ${registrationData.ticketId}\nSave this message as your ticket reference.`;
        console.log("WhatsApp notification:", whatsappMessage);
      }
      
      toast.success(`Registration successful! Ticket ID: ${registrationData.ticketId}. Check your email and WhatsApp for confirmation.`, {
        duration: 5000
      });
      
      // Update the event to show as registered
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, registeredCount: event.registeredCount + 1 }
          : event
      ));

      // Add to registered events
      const eventToRegister = events.find(e => e.id === eventId);
      if (eventToRegister) {
        setRegisteredEvents(prev => [...prev, { 
          ...eventToRegister, 
          isRegistered: true,
          registrationData 
        }]);
      }
      
      // Update the original event with registration data for ticket display
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, registeredCount: event.registeredCount + 1, registrationData }
          : event
      ));
    } else {
      // Fallback for simple registration
      toast.success("Registration successful! Check your email for confirmation.");
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, registeredCount: event.registeredCount + 1 }
          : event
      ));
    }
  };

  const handleDownloadTicket = (eventId: string) => {
    toast.success("Ticket downloaded successfully!");
    // In real app, this would generate and download a PDF ticket
  };

  const handleViewDetails = (eventId: string) => {
    toast.info("Opening event details...");
    // In real app, this would open a detailed event view
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Bell className="w-5 h-5 text-blue-600" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "events":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Available Events</h2>
                <p className="text-gray-600">Discover and register for upcoming events</p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {events.length} Events Available
              </Badge>
            </div>

            {events.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Events Available</h3>
                  <p className="text-gray-600">Check back later for new events!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <EventCard
                      event={event}
                      userType="student"
                      onRegister={handleRegister}
                      onViewDetails={handleViewDetails}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        );

      case "my-events":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">My Registered Events</h2>
                <p className="text-gray-600">All events you've registered for</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {registeredEvents.filter(e => e.status === "upcoming").length} Upcoming
                </Badge>
                <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                  {registeredEvents.filter(e => e.status === "completed").length} Completed
                </Badge>
              </div>
            </div>

            {registeredEvents.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Registered Events</h3>
                  <p className="text-gray-600">Register for events to see them here!</p>
                  <Button className="mt-4" onClick={() => window.location.reload()}>Browse Events</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Upcoming Events */}
                {registeredEvents.filter(e => e.status === "upcoming").length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Upcoming Events ({registeredEvents.filter(e => e.status === "upcoming").length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {registeredEvents
                        .filter(event => event.status === "upcoming")
                        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                        .map((event, index) => (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <EventCard
                              event={event}
                              userType="student"
                              onDownloadTicket={handleDownloadTicket}
                              onViewDetails={handleViewDetails}
                            />
                          </motion.div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Completed Events */}
                {registeredEvents.filter(e => e.status === "completed").length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      Completed Events ({registeredEvents.filter(e => e.status === "completed").length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {registeredEvents
                        .filter(event => event.status === "completed")
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((event, index) => (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="relative">
                              <EventCard
                                event={event}
                                userType="student"
                                onDownloadTicket={handleDownloadTicket}
                                onViewDetails={handleViewDetails}
                              />
                              <div className="absolute top-2 right-2">
                                <Badge className="bg-green-100 text-green-800 border-0">
                                  Attended
                                </Badge>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Registration Summary */}
                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-blue-600" />
                      Registration Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-blue-600">
                          {registeredEvents.length}
                        </div>
                        <div className="text-sm text-gray-600">Total Registrations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-green-600">
                          {registeredEvents.filter(e => e.status === "upcoming").length}
                        </div>
                        <div className="text-sm text-gray-600">Upcoming Events</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-purple-600">
                          {registeredEvents.filter(e => e.status === "completed").length}
                        </div>
                        <div className="text-sm text-gray-600">Events Attended</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        );

      case "college-events":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Other College Events</h2>
                <p className="text-gray-600">Inter-college and external events from other institutions</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                  {collegeEvents.length} External Events
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {collegeEvents.filter(e => e.status === "upcoming").length} Available
                </Badge>
              </div>
            </div>

            {/* Info Banner */}
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-purple-600" />
                  <div>
                    <h3 className="font-medium text-purple-900">External Events</h3>
                    <p className="text-sm text-purple-700">
                      These events are organized by other colleges and institutions. Registration may have different requirements.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Event Categories */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">All Events</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Sports</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Academic</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Technical</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Competition</Badge>
            </div>

            {collegeEvents.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No External Events Available</h3>
                  <p className="text-gray-600">Check back later for events from other colleges!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {collegeEvents
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="relative">
                        <EventCard
                          event={event}
                          userType="student"
                          onRegister={handleRegister}
                          onViewDetails={handleViewDetails}
                        />
                        {/* External Event Badge */}
                        <div className="absolute -top-2 -right-2">
                          <Badge className="bg-purple-600 text-white border-0 shadow-lg">
                            External
                          </Badge>
                        </div>
                        {/* College Name Footer */}
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-sm">
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                              <Building2 className="w-3 h-3" />
                              <span className="truncate">{event.collegeName}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            )}

            {/* Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-purple-600" />
                  External Events Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-semibold text-purple-600">
                      {collegeEvents.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Events</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-semibold text-green-600">
                      {collegeEvents.filter(e => e.status === "upcoming").length}
                    </div>
                    <div className="text-sm text-gray-600">Available</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-semibold text-blue-600">
                      {new Set(collegeEvents.map(e => e.collegeName)).size}
                    </div>
                    <div className="text-sm text-gray-600">Colleges</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-semibold text-orange-600">
                      {new Set(collegeEvents.map(e => e.category)).size}
                    </div>
                    <div className="text-sm text-gray-600">Categories</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Notifications</h2>
                <p className="text-gray-600">Stay updated with latest announcements</p>
              </div>
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                {notifications.filter(n => !n.read).length} Unread
              </Badge>
            </div>

            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`transition-all duration-200 ${
                    notification.read ? "bg-gray-50" : "bg-white border-l-4 border-l-blue-500"
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{notification.title}</h4>
                          <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                          <p className="text-gray-400 text-xs mt-2">
                            {new Date(notification.timestamp).toLocaleString()}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">Welcome back, {user.name}!</h2>
              <p className="text-gray-600">Here's what's happening in your events</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{events.length}</p>
                      <p className="text-gray-600 text-sm">Available Events</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Star className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{registeredEvents.length}</p>
                      <p className="text-gray-600 text-sm">Registered Events</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <Bell className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{notifications.filter(n => !n.read).length}</p>
                      <p className="text-gray-600 text-sm">Unread Notifications</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>Your next registered events</CardDescription>
              </CardHeader>
              <CardContent>
                {registeredEvents.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No upcoming events</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {registeredEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{event.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {new Date(event.date).toLocaleDateString()} at {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.venue}
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Ticket
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-6"
    >
      {renderContent()}
    </motion.div>
  );
}