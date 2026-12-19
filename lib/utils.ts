import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// "2027-03-15" -> "Mar 15, 2027" (UTC so server and client render the same text)
export function formatDate(date: string) {
  const parsed = new Date(date)
  if (isNaN(parsed.getTime())) return date

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

// "18:30" -> "6:30 PM"
export function formatTime(time: string) {
  const match = /^(\d{2}):(\d{2})$/.exec(time)
  if (!match) return time

  const hours = Number(match[1])
  const period = hours >= 12 ? "PM" : "AM"
  return `${hours % 12 || 12}:${match[2]} ${period}`
}
