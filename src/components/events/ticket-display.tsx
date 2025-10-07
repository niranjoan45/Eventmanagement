import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { toast } from "sonner@2.0.3";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  User,
  Download,
  X,
  QrCode,
  Share2,
  Star,
  Building2,
  CheckCircle,
  Ticket
} from "lucide-react";

interface TicketDisplayProps {
  event: any;
  registrationData?: any;
  onClose: () => void;
}

export function TicketDisplay({ event, registrationData, onClose }: TicketDisplayProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    
    try {
      // Simulate download process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would generate and download a PDF
      const ticketData = {
        eventTitle: event.title,
        ticketId: registrationData?.ticketId || `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        studentName: registrationData?.firstName && registrationData?.lastName 
          ? `${registrationData.firstName} ${registrationData.lastName}`
          : "Student Name",
        eventDate: new Date(event.date).toLocaleDateString(),
        eventTime: event.time,
        venue: event.venue
      };
      
      console.log("Downloading ticket:", ticketData);
      toast.success("Ticket downloaded successfully!");
      
    } catch (error) {
      toast.error("Failed to download ticket. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = () => {
    const shareData = {
      title: `Event Ticket - ${event.title}`,
      text: `I'm attending ${event.title} on ${new Date(event.date).toLocaleDateString()}!`,
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData);
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
      toast.success("Ticket details copied to clipboard!");
    }
  };

  const ticketId = registrationData?.ticketId || `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const studentName = registrationData?.firstName && registrationData?.lastName 
    ? `${registrationData.firstName} ${registrationData.lastName}`
    : "Student Name";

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
        className="w-full max-w-2xl max-h-[90vh] overflow-auto"
      >
        {/* Ticket Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with close button */}
          <div className="flex items-center justify-between p-4 bg-gray-50 border-b">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Ticket className="w-6 h-6 text-blue-600" />
              Event Ticket
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-gray-200"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Ticket Design */}
          <div ref={ticketRef} className="p-6">
            <Card className="relative overflow-hidden border-2 border-dashed border-gray-300 bg-gradient-to-r from-blue-50 to-purple-50">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
              
              {/* Left side perforation circles */}
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2">
                <div className="w-4 h-4 bg-white rounded-full border-2 border-gray-300"></div>
              </div>
              
              {/* Right side perforation circles */}
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2">
                <div className="w-4 h-4 bg-white rounded-full border-2 border-gray-300"></div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className="bg-green-100 text-green-800 border-green-200 mb-2">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Confirmed
                    </Badge>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{event.title}</h3>
                    <p className="text-gray-600">Ticket ID: {ticketId}</p>
                  </div>
                  
                  {/* QR Code placeholder */}
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gray-900 rounded-lg flex items-center justify-center">
                      <QrCode className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Scan at venue</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Event Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-semibold">{new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Time</p>
                        <p className="font-semibold">{event.time}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Venue</p>
                        <p className="font-semibold">{event.venue}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Attendee</p>
                        <p className="font-semibold">{studentName}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Organizer</p>
                        <p className="font-semibold">{event.organizer}</p>
                      </div>
                    </div>

                    {event.eventType === "external" && (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Institution</p>
                          <p className="font-semibold">{event.collegeName}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Additional Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    Event Description
                  </h4>
                  <p className="text-gray-700 text-sm">{event.description}</p>
                </div>

                {/* Registration Details */}
                {registrationData?.registrationDate && (
                  <div className="text-center text-sm text-gray-500">
                    <p>Registered on {new Date(registrationData.registrationDate).toLocaleDateString()}</p>
                    {registrationData.studentId && (
                      <p>Student ID: {registrationData.studentId}</p>
                    )}
                  </div>
                )}

                {/* Important Notes */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <h4 className="font-semibold text-yellow-800 mb-1">Important Notes:</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Please arrive 15 minutes before the event starts</li>
                    <li>• Bring a valid ID for verification</li>
                    <li>• Show this ticket (digital or printed) at the venue</li>
                    <li>• Contact organizer for any queries or changes</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="p-4 bg-gray-50 border-t flex gap-3">
            <Button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isDownloading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              {isDownloading ? "Downloading..." : "Download PDF"}
            </Button>
            
            <Button
              onClick={handleShare}
              variant="outline"
              className="flex-1 border-gray-300"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Ticket
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}