"use client";

import { motion } from "framer-motion";
import { Sun, Moon, Cloud } from "lucide-react";
import { useSyncExternalStore } from "react";

interface WelcomeSectionProps {
  userName: string;
  role: "learner" | "tutor" | "employer";
}

// The local hour, read from the browser clock. -1 on the server, so the
// greeting falls back to a neutral "Welcome" until the client takes over.
const subscribeNoop = () => () => {};
function getCurrentHour() {
  return new Date().getHours();
}
function getServerHour() {
  return -1;
}

export function WelcomeSection({ userName, role }: WelcomeSectionProps) {
  const hour = useSyncExternalStore(
    subscribeNoop,
    getCurrentHour,
    getServerHour
  );

  let greeting = "Welcome";
  let icon: React.ReactNode = null;
  if (hour >= 0 && hour < 12) {
    greeting = "Good morning";
    icon = <Sun className="h-6 w-6 text-yellow-500" />;
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon";
    icon = <Cloud className="h-6 w-6 text-blue-400" />;
  } else if (hour >= 18) {
    greeting = "Good evening";
    icon = <Moon className="h-6 w-6 text-indigo-400" />;
  }

  const getRoleDescription = () => {
    switch (role) {
      case "learner":
        return "Ready to expand your knowledge?";
      case "tutor":
        return "Time to inspire some students.";
      case "employer":
        return "Looking for top talent today?";
      default:
        return "Welcome back to Orbit.";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-2"
    >
      <div className="flex items-center gap-3">
        {icon}
        <h1 className="text-3xl font-bold text-text-primary">
          {greeting}, {userName.split(" ")[0]}
        </h1>
      </div>
      <p className="text-text-secondary">{getRoleDescription()}</p>
    </motion.div>
  );
}
