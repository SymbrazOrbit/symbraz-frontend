"use client";

import { motion } from "framer-motion";
import { Sun, Moon, Cloud } from "lucide-react";
import { useEffect, useState } from "react";

interface WelcomeSectionProps {
  userName: string;
  role: "learner" | "tutor" | "employer";
}

export function WelcomeSection({ userName, role }: WelcomeSectionProps) {
  const [greeting, setGreeting] = useState("Welcome");
  const [icon, setIcon] = useState<React.ReactNode>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
      setIcon(<Sun className="h-6 w-6 text-yellow-500" />);
    } else if (hour < 18) {
      setGreeting("Good afternoon");
      setIcon(<Cloud className="h-6 w-6 text-blue-400" />);
    } else {
      setGreeting("Good evening");
      setIcon(<Moon className="h-6 w-6 text-indigo-400" />);
    }
  }, []);

  const getRoleDescription = () => {
    switch (role) {
      case "learner":
        return "Ready to expand your knowledge?";
      case "tutor":
        return "Time to inspire some students.";
      case "employer":
        return "Looking for top talent today?";
      default:
        return "Welcome back to Symbraz Orbit.";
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
