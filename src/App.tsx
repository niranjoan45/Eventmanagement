import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoginForm } from "./components/auth/login-form";
import { Sidebar } from "./components/layout/sidebar";
import { StudentDashboard } from "./components/dashboard/student-dashboard";
import { StaffDashboard } from "./components/dashboard/staff-dashboard";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogin = (userType: string, userData: any) => {
    setUser(userData);
    // Set default tab based on user type
    if (userType === "student") {
      setActiveTab("events");
    } else {
      setActiveTab("dashboard");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab("dashboard");
  };

  const renderDashboard = () => {
    if (!user) return null;

    switch (user.userType) {
      case "student":
        return <StudentDashboard user={user} activeTab={activeTab} />;
      case "staff":
        return <StaffDashboard user={user} activeTab={activeTab} />;
      case "admin":
        return <StaffDashboard user={user} activeTab={activeTab} />; // Admin uses extended staff dashboard
      default:
        return null;
    }
  };

  if (!user) {
    return (
      <>
        <LoginForm onLogin={handleLogin} />
        <Toaster position="top-right" richColors />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderDashboard()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Toaster position="top-right" richColors />
    </div>
  );
}