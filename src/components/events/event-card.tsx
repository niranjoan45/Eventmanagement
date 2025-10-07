import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { StudentRegistrationForm } from "./student-registration-form";
import { TicketDisplay } from "./ticket-display";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Star,
  Edit,
  Trash2,
  Eye,
  Download
} from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  maxParticipants: number;
  registeredCount: number;
  organizer: string;
  category: string;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  image?: string;
  isRegistered?: boolean;
  canEdit?: boolean;
  eventType?: "internal" | "external";
  collegeName?: string;
  ticketId?: string;
  registrationDate?: string;
}

interface EventCardProps {
  event: Event;
  userType: string;
  onRegister?: (eventId: string, registrationData?: any) => void;
  onEdit?: (eventId: string) => void;
  onDelete?: (eventId: string) => void;
  onViewDetails?: (eventId: string) => void;
  onDownloadTicket?: (eventId: string) => void;
}

export function EventCard({
  event,
  userType,
  onRegister,
  onEdit,
  onDelete,
  onViewDetails,
  onDownloadTicket
}: EventCardProps) {
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showTicket, setShowTicket] = useState(false);

  const handleRegistrationSubmit = (registrationData: any) => {
    onRegister?.(event.id, registrationData);
    setShowRegistrationForm(false);
  };

  const handleShowTicket = () => {
    setShowTicket(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "ongoing":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "academic": "bg-purple-100 text-purple-800",
      "cultural": "bg-pink-100 text-pink-800",
      "sports": "bg-orange-100 text-orange-800",
      "technical": "bg-cyan-100 text-cyan-800",
      "workshop": "bg-yellow-100 text-yellow-800",
      "seminar": "bg-indigo-100 text-indigo-800"
    };
    return colors[category.toLowerCase()] || "bg-gray-100 text-gray-800";
  };

  const isEventFull = event.registeredCount >= event.maxParticipants;
  const registrationPercentage = (event.registeredCount / event.maxParticipants) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
        <CardHeader className="p-0 relative">
          <div className="relative h-48 overflow-hidden">
            <ImageWithFallback
              src={event.image || "https://images.unsplash.com/photo-1741720354158-574895ff15ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzJTIwZXZlbnRzfGVufDF8fHx8MTc1OTc2NzU5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Status and Category Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className={`${getStatusColor(event.status)} border-0`}>
                {event.status}
              </Badge>
              <Badge className={`${getCategoryColor(event.category)} border-0`}>
                {event.category}
              </Badge>
            </div>

            {/* Favorite/Registered Badge */}
            {event.isRegistered && (
              <div className="absolute top-4 right-4">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-yellow-800 fill-current" />
                </div>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-4">
          <div>
            <h3 className="font-semibold text-xl text-gray-900 mb-2 line-clamp-2">
              {event.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2">
              {event.description}
            </p>
          </div>

          {/* Event Details */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{event.venue}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>{event.registeredCount}/{event.maxParticipants} registered</span>
            </div>
          </div>

          {/* Registration Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Registration</span>
              <span className={`${isEventFull ? "text-red-600" : "text-green-600"}`}>
                {registrationPercentage.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${registrationPercentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`h-2 rounded-full ${
                  isEventFull ? "bg-red-500" : "bg-gradient-to-r from-green-500 to-blue-500"
                }`}
              />
            </div>
          </div>

          {/* Organizer */}
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarFallback className="text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                {event.organizer.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-600">by {event.organizer}</span>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex gap-2">
          {userType === "student" && (
            <>
              {event.isRegistered ? (
                <div className="flex gap-2 w-full">
                  <Button
                    onClick={handleShowTicket}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    View Ticket
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onViewDetails?.(event.id)}
                    className="border-gray-300"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowRegistrationForm(true)}
                  disabled={isEventFull || event.status !== "upcoming"}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white disabled:opacity-50"
                >
                  {isEventFull ? "Event Full" : "Register Now"}
                </Button>
              )}
            </>
          )}

          {(userType === "staff" || userType === "admin") && (
            <div className="flex gap-2 w-full">
              <Button
                variant="outline"
                onClick={() => onViewDetails?.(event.id)}
                className="flex-1 border-gray-300"
              >
                <Eye className="w-4 h-4 mr-2" />
                View
              </Button>
              {event.canEdit && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => onEdit?.(event.id)}
                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onDelete?.(event.id)}
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          )}
        </CardFooter>
      </Card>

      {/* Registration Form Modal */}
      {showRegistrationForm && (
        <StudentRegistrationForm
          event={event}
          onSubmit={handleRegistrationSubmit}
          onCancel={() => setShowRegistrationForm(false)}
        />
      )}

      {/* Ticket Display Modal */}
      {showTicket && (
        <TicketDisplay
          event={event}
          registrationData={event.registrationData}
          onClose={() => setShowTicket(false)}
        />
      )}
    </motion.div>
  );
}