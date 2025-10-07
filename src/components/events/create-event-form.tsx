import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { toast } from "sonner@2.0.3";
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  Image as ImageIcon,
  AlertTriangle,
  Save,
  X
} from "lucide-react";

interface CreateEventFormProps {
  onSubmit: (eventData: any) => void;
  onCancel: () => void;
  existingEvents?: any[];
}

export function CreateEventForm({ onSubmit, onCancel, existingEvents = [] }: CreateEventFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: new Date(),
    time: "",
    venue: "",
    maxParticipants: "",
    category: "",
    image: "",
    registrationDeadline: new Date(),
    requirements: "",
    contactEmail: "",
    contactPhone: ""
  });

  const [showCalendar, setShowCalendar] = useState(false);
  const [showDeadlineCalendar, setShowDeadlineCalendar] = useState(false);
  const [conflicts, setConflicts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    "Academic",
    "Cultural",
    "Sports",
    "Technical",
    "Workshop",
    "Seminar",
    "Competition",
    "Social"
  ];

  const venues = [
    "Main Auditorium",
    "Conference Hall A",
    "Conference Hall B",
    "Sports Complex",
    "Library Hall",
    "Outdoor Ground",
    "Cafeteria",
    "Lab Complex"
  ];

  const checkForConflicts = (selectedDate: Date, selectedTime: string, selectedVenue: string) => {
    const conflicts = existingEvents.filter(event => {
      const eventDate = new Date(event.date);
      const isSameDate = eventDate.toDateString() === selectedDate.toDateString();
      const isSameVenue = event.venue === selectedVenue;
      const isSameTime = event.time === selectedTime;
      
      return isSameDate && isSameVenue && isSameTime;
    });

    setConflicts(conflicts);
    
    if (conflicts.length > 0) {
      toast.error(`Venue conflict detected! ${selectedVenue} is already booked for ${selectedTime} on ${selectedDate.toDateString()}`);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Check for conflicts when date, time, or venue changes
    if (field === "date" || field === "time" || field === "venue") {
      const { date, time, venue } = { ...formData, [field]: value };
      if (date && time && venue) {
        checkForConflicts(date, time, venue);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (conflicts.length > 0) {
      toast.error("Please resolve venue conflicts before creating the event");
      return;
    }

    setIsLoading(true);

    try {
      const eventData = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        registeredCount: 0,
        status: "upcoming",
        organizer: "Current User", // This would come from the logged-in user
        createdAt: new Date().toISOString()
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      onSubmit(eventData);
      toast.success("Event created successfully!");
      
    } catch (error) {
      toast.error("Failed to create event. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-auto"
      >
        <Card className="shadow-2xl border-0 bg-white">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Create New Event</CardTitle>
                <CardDescription className="text-blue-100">
                  Fill in the details to create a new event
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onCancel}
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Event Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="Enter event title"
                      className="mt-1"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="maxParticipants">Max Participants *</Label>
                    <Input
                      id="maxParticipants"
                      type="number"
                      value={formData.maxParticipants}
                      onChange={(e) => handleInputChange("maxParticipants", parseInt(e.target.value))}
                      placeholder="Enter maximum participants"
                      className="mt-1"
                      min="1"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="image">Event Image URL</Label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) => handleInputChange("image", e.target.value)}
                        placeholder="Enter image URL"
                        className="flex-1"
                      />
                      <Button type="button" variant="outline" size="icon">
                        <ImageIcon className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Date and Time */}
                <div className="space-y-4">
                  <div>
                    <Label>Event Date *</Label>
                    <Popover open={showCalendar} onOpenChange={setShowCalendar}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal mt-1"
                        >
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {formData.date ? formData.date.toDateString() : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.date}
                          onSelect={(date) => {
                            handleInputChange("date", date);
                            setShowCalendar(false);
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label htmlFor="time">Event Time *</Label>
                    <div className="flex gap-2 mt-1">
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => handleInputChange("time", e.target.value)}
                        className="flex-1"
                        required
                      />
                      <Clock className="w-9 h-9 p-2 text-gray-400 border rounded-md" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="venue">Venue *</Label>
                    <Select value={formData.venue} onValueChange={(value) => handleInputChange("venue", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select venue" />
                      </SelectTrigger>
                      <SelectContent>
                        {venues.map((venue) => (
                          <SelectItem key={venue} value={venue}>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              {venue}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Registration Deadline *</Label>
                    <Popover open={showDeadlineCalendar} onOpenChange={setShowDeadlineCalendar}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal mt-1"
                        >
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {formData.registrationDeadline ? formData.registrationDeadline.toDateString() : "Select deadline"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.registrationDeadline}
                          onSelect={(date) => {
                            handleInputChange("registrationDeadline", date);
                            setShowDeadlineCalendar(false);
                          }}
                          disabled={(date) => date < new Date() || date > formData.date}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>

              {/* Conflict Alert */}
              {conflicts.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4"
                >
                  <div className="flex items-center gap-2 text-red-800 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Venue Conflict Detected</span>
                  </div>
                  <p className="text-red-600 text-sm">
                    The selected venue and time conflicts with existing events. Please choose a different time or venue.
                  </p>
                </motion.div>
              )}

              {/* Description and Details */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="description">Event Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe your event..."
                    className="mt-1 min-h-[100px]"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="requirements">Requirements/Prerequisites</Label>
                  <Textarea
                    id="requirements"
                    value={formData.requirements}
                    onChange={(e) => handleInputChange("requirements", e.target.value)}
                    placeholder="Any specific requirements or prerequisites..."
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                      placeholder="contact@example.com"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                      placeholder="+1 234 567 8900"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-4 pt-6 border-t">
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
                  disabled={conflicts.length > 0 || isLoading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  {isLoading ? "Creating..." : "Create Event"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}