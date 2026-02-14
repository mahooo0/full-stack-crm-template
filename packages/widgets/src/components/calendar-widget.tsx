"use client"

import * as React from "react"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"

interface CalendarWidgetProps {
  highlightedDates?: Date[]
  onDateClick?: (date: Date) => void
  className?: string
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

function isSameDay(d1: Date, d2: Date): boolean {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  )
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}

export function CalendarWidget({
  highlightedDates = [],
  onDateClick,
  className,
}: CalendarWidgetProps) {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = React.useState(today.getMonth())
  const [currentYear, setCurrentYear] = React.useState(today.getFullYear())

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const prevMonthDays = getDaysInMonth(
    currentMonth === 0 ? currentYear - 1 : currentYear,
    currentMonth === 0 ? 11 : currentMonth - 1
  )

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const isHighlighted = (day: number): boolean => {
    const date = new Date(currentYear, currentMonth, day)
    return highlightedDates.some((d) => isSameDay(d, date))
  }

  const isToday = (day: number): boolean => {
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth &&
      today.getFullYear() === currentYear
    )
  }

  const handleDateClick = (day: number) => {
    if (onDateClick) {
      onDateClick(new Date(currentYear, currentMonth, day))
    }
  }

  const calendarCells: React.ReactNode[] = []

  // Previous month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = prevMonthDays - i
    calendarCells.push(
      <div
        key={`prev-${day}`}
        className="flex h-8 w-8 items-center justify-center text-xs text-muted-foreground/40"
      >
        {day}
      </div>
    )
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const highlighted = isHighlighted(day)
    const todayDay = isToday(day)

    calendarCells.push(
      <button
        key={`current-${day}`}
        type="button"
        onClick={() => handleDateClick(day)}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full text-xs transition-colors",
          "hover:bg-accent",
          todayDay && "bg-primary text-primary-foreground hover:bg-primary/90",
          highlighted && !todayDay && "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
          !todayDay && !highlighted && "text-foreground"
        )}
      >
        {day}
      </button>
    )
  }

  // Next month leading days
  const totalCells = calendarCells.length
  const remainingCells = 42 - totalCells
  for (let day = 1; day <= remainingCells; day++) {
    calendarCells.push(
      <div
        key={`next-${day}`}
        className="flex h-8 w-8 items-center justify-center text-xs text-muted-foreground/40"
      >
        {day}
      </div>
    )
  }

  return (
    <div className={cn("flex h-full flex-col", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-1 pb-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={goToPreviousMonth}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">
          {MONTHS[currentMonth]} {currentYear}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={goToNextMonth}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-0">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="flex h-8 items-center justify-center text-[10px] font-medium text-muted-foreground"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid flex-1 grid-cols-7 gap-0">
        {calendarCells}
      </div>
    </div>
  )
}
