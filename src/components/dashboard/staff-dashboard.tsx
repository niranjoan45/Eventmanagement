import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { EventCard } from "../events/event-card";
import { CreateEventForm } from "../events/create-event-form";
import { toast } from "sonner@2.0.3";
import {
  Calendar,
  Users,
  MapPin,
  PlusCircle,
  BarChart3,
  FileText,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react";

interface StaffDashboardProps {
  user: any;
  activeTab: string;
}

export function StaffDashboard({ user, activeTab }: StaffDashboardProps) {
  const [events, setEvents] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [venues, setVenues] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, this would come from API
    const mockEvents = [
      {
        id: "1",
        title: "Tech Innovation Workshop",
        description: "Hands-on workshop covering latest technology trends and innovations in software development.",
        date: "2024-11-15",
        time: "14:00",
        venue: "Conference Hall A",
        maxParticipants: 50,
        registeredCount: 32,
        organizer: user.name,
        category: "workshop",
        status: "upcoming",
        canEdit: true
      },
      {
        id: "2",
        title: "Data Science Seminar",
        description: "Expert-led seminar on machine learning and data analytics applications in business.",
        date: "2024-11-22",
        time: "10:00",
        venue: "Main Auditorium",
        maxParticipants: 200,
        registeredCount: 156,
        organizer: user.name,
        category: "seminar",
        status: "upcoming",
        canEdit: true
      }
    ];

    const mockVenues = [
      {
        id: "1",
        name: "Main Auditorium",
        capacity: 500,
        equipment: ["Projector", "Sound System", "Microphones"],
        availability: "Available",
        nextBooking: "2024-11-15 14:00"
      },
      {
        id: "2",
        name: "Conference Hall A",
        capacity: 100,
        equipment: ["Projector", "Whiteboard", "WiFi"],
        availability: "Booked",
        nextBooking: "2024-11-12 09:00"
      },
      {
        id: "3",
        name: "Lab Complex",
        capacity: 50,
        equipment: ["Computers", "Projector", "Software"],
        availability: "Available",
        nextBooking: "2024-11-20 13:00"
      }
    ];

    const mockAnalytics = {
      totalEvents: 15,
      totalRegistrations: 847,
      averageAttendance: 78,
      upcomingEvents: 8,
      completedEvents: 7,
      popularCategories: [
        { name: "Technical", count: 6 },
        { name: "Workshop", count: 4 },
        { name: "Seminar", count: 3 },
        { name: "Cultural", count: 2 }
      ]
    };

    setTimeout(() => {
      setEvents(mockEvents);
      setVenues(mockVenues);
      setAnalytics(mockAnalytics);
      setLoading(false);
    }, 1000);
  }, [user.name]);

  const handleCreateEvent = (eventData: any) => {
    setEvents([...events, { ...eventData, canEdit: true }]);
    setShowCreateForm(false);
    toast.success("Event created successfully!");
  };

  const handleEditEvent = (eventId: string) => {
    toast.info("Opening event editor...");
    // In real app, this would open an edit form
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(event => event.id !== eventId));
    toast.success("Event deleted successfully!");
  };

  const handleViewDetails = (eventId: string) => {
    toast.info("Opening event details...");
    // In real app, this would open detailed view
  };

  const getVenueStatusColor = (availability: string) => {
    return availability === "Available" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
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
      case "dashboard":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">Staff Dashboard</h2>
              <p className="text-gray-600">Manage your events and track performance</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{analytics.totalEvents}</p>
                      <p className="text-gray-600 text-sm">Total Events</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{analytics.totalRegistrations}</p>
                      <p className="text-gray-600 text-sm">Total Registrations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{analytics.averageAttendance}%</p>
                      <p className="text-gray-600 text-sm">Avg Attendance</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">{analytics.upcomingEvents}</p>
                      <p className="text-gray-600 text-sm">Upcoming Events</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your events and venues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={() => setShowCreateForm(true)}
                    className="h-20 flex flex-col gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  >
                    <PlusCircle className="w-6 h-6" />
                    Create New Event
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2">
                    <BarChart3 className="w-6 h-6" />
                    View Analytics
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col gap-2">
                    <MapPin className="w-6 h-6" />
                    Manage Venues
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Events */}
            <Card>
              <CardHeader>
                <CardTitle>Your Recent Events</CardTitle>
                <CardDescription>Events you've created and manage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {events.slice(0, 2).map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <EventCard
                        event={event}
                        userType="staff"
                        onEdit={handleEditEvent}
                        onDelete={handleDeleteEvent}
                        onViewDetails={handleViewDetails}
                      />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "events":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Manage Events</h2>
                <p className="text-gray-600">View and manage all your events</p>
              </div>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            </div>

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
                    userType="staff"
                    onEdit={handleEditEvent}
                    onDelete={handleDeleteEvent}
                    onViewDetails={handleViewDetails}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "create-event":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">Create New Event</h2>
              <p className="text-gray-600">Fill in the details to create a new event</p>
            </div>
            <CreateEventForm
              onSubmit={handleCreateEvent}
              onCancel={() => {}}
              existingEvents={events}
            />
          </div>
        );

      case "venues":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Venue Management</h2>
                <p className="text-gray-600">Monitor venue availability and bookings</p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {venues.filter(v => v.availability === "Available").length} Available
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {venues.map((venue, index) => (
                <motion.div
                  key={venue.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{venue.name}</CardTitle>
                        <Badge className={getVenueStatusColor(venue.availability)}>
                          {venue.availability}
                        </Badge>
                      </div>
                      <CardDescription>
                        Capacity: {venue.capacity} people
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Equipment</h4>
                        <div className="flex flex-wrap gap-1">
                          {venue.equipment.map((item) => (
                            <Badge key={item} variant="outline" className="text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">Next Booking</h4>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(venue.nextBooking).toLocaleString()}
                        </p>
                      </div>
                      <Button variant="outline" className="w-full">
                        View Schedule
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "registrations":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">Event Registrations</h2>
              <p className="text-gray-600">Monitor and manage event registrations</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>{event.title}</CardTitle>
                          <CardDescription>
                            {new Date(event.date).toLocaleDateString()} at {event.time}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">
                          {event.registeredCount}/{event.maxParticipants} registered
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Registration Progress</span>
                          <span className="font-medium">
                            {Math.round((event.registeredCount / event.maxParticipants) * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(event.registeredCount / event.maxParticipants) * 100}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-2" />
                            Export List
                          </Button>
                          <Button variant="outline" size="sm">
                            <Users className="w-4 h-4 mr-2" />
                            View Attendees
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      default:
        return renderContent();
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
      
      {showCreateForm && (
        <CreateEventForm
          onSubmit={handleCreateEvent}
          onCancel={() => setShowCreateForm(false)}
          existingEvents={events}
        />
      )}
    </motion.div>
  );
}