import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  Calendar,
  Users,
  Settings,
  BarChart3,
  MapPin,
  Bell,
  LogOut,
  GraduationCap,
  Shield,
  PlusCircle,
  FileText,
  Star,
  Building2
} from "lucide-react";

interface SidebarProps {
  user: any;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export function Sidebar({ user, activeTab, onTabChange, onLogout }: SidebarProps) {
  const studentMenuItems = [
    { id: "events", label: "Available Events", icon: Calendar },
    { id: "my-events", label: "My Events", icon: Star },
    { id: "college-events", label: "College Events", icon: Building2 },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const staffMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "events", label: "Manage Events", icon: Calendar },
    { id: "create-event", label: "Create Event", icon: PlusCircle },
    { id: "venues", label: "Venues", icon: MapPin },
    { id: "registrations", label: "Registrations", icon: FileText },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const adminMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "events", label: "All Events", icon: Calendar },
    { id: "create-event", label: "Create Event", icon: PlusCircle },
    { id: "users", label: "User Management", icon: Users },
    { id: "venues", label: "Venues", icon: MapPin },
    { id: "college-events", label: "College Events", icon: Building2 },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const getMenuItems = () => {
    switch (user.userType) {
      case "student":
        return studentMenuItems;
      case "staff":
        return staffMenuItems;
      case "admin":
        return adminMenuItems;
      default:
        return [];
    }
  };

  const getUserTypeColor = () => {
    switch (user.userType) {
      case "student":
        return "bg-blue-100 text-blue-800";
      case "staff":
        return "bg-green-100 text-green-800";
      case "admin":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getUserTypeIcon = () => {
    switch (user.userType) {
      case "student":
        return GraduationCap;
      case "staff":
        return Users;
      case "admin":
        return Shield;
      default:
        return Users;
    }
  };

  const UserIcon = getUserTypeIcon();

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-64 bg-white border-r border-gray-200 shadow-lg flex flex-col h-screen"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">EventHub</h2>
            <p className="text-sm text-gray-500">Management System</p>
          </div>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
              <UserIcon className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 truncate">{user.name}</p>
            <Badge variant="secondary" className={`text-xs ${getUserTypeColor()}`}>
              {user.userType}
            </Badge>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {getMenuItems().map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start gap-3 transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`} />
                {item.label}
              </Button>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={onLogout}
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </Button>
      </div>
    </motion.div>
  );
}