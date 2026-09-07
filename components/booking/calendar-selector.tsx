"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { getBookingDateRange, getDateString, isValidBookingDate } from "@/lib/booking-utils";

interface CalendarSelectorProps {
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
}

export function CalendarSelector({ selectedDate, onSelectDate }: CalendarSelectorProps) {
  const { start: minDate, end: maxDate } = getBookingDateRange();
  const [currentMonth, setCurrentMonth] = useState(new Date(minDate));

  // Get all dates in current month
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const lastDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const dates: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    dates.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    dates.push(i);
  }

  const isDateValid = (day: number): boolean => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return isValidBookingDate(date) && date <= maxDate;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleSelectDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateString = getDateString(date);
    onSelectDate(dateString);
  };

  const monthName = currentMonth.toLocaleString("default", { month: "long", year: "numeric" });
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="mb-4 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-text-primary">Select Date</h3>
      </div>

      <div className="space-y-4">
        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevMonth}
            className="rounded-md p-2 hover:bg-surface-bg transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-text-secondary" />
          </button>
          <p className="text-sm font-semibold text-text-primary">{monthName}</p>
          <button
            onClick={handleNextMonth}
            className="rounded-md p-2 hover:bg-surface-bg transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-1">
          {dayLabels.map(label => (
            <div
              key={label}
              className="py-2 text-center text-xs font-semibold text-text-secondary"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {dates.map((day, index) => {
            if (day === null) {
              return (
                <div key={`empty-${index}`} className="aspect-square" />
              );
            }

            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const dateString = getDateString(date);
            const isValid = isDateValid(day);
            const isSelected = selectedDate === dateString;

            return (
              <motion.button
                key={day}
                onClick={() => isValid && handleSelectDate(day)}
                disabled={!isValid}
                whileHover={isValid ? { scale: 1.05 } : {}}
                whileTap={isValid ? { scale: 0.95 } : {}}
                className={`
                  aspect-square rounded-md text-sm font-medium transition-all
                  ${isSelected
                    ? "bg-primary text-white"
                    : isValid
                      ? "bg-surface-bg text-text-primary hover:bg-primary/10 cursor-pointer"
                      : "bg-surface-bg text-text-secondary/40 cursor-not-allowed"
                  }
                `}
              >
                {day}
              </motion.button>
            );
          })}
        </div>

        {/* Help Text */}
        <p className="text-xs text-text-secondary">
          Showing availability for the tutor&apos;s working hours on each date
        </p>
      </div>
    </motion.div>
  );
}