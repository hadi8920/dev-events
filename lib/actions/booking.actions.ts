"use server";

import { refresh } from "next/cache";
import connectDB from "@/lib/mongodb";
import Booking from "@/database/booking.model";

export interface BookingState {
  success: boolean;
  message: string;
}

export async function createBooking(_prevState: BookingState, formData: FormData): Promise<BookingState> {
  const eventId = String(formData.get("eventId") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!eventId) {
    return { success: false, message: "Missing event. Please reload the page and try again." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  try {
    await connectDB();
    await Booking.create({ eventId, email });

    // Re-render the current page so the booking count updates
    refresh();

    return { success: true, message: "You're booked! See you at the event." };
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return { success: false, message: "This email has already booked a spot for this event." };
    }

    if (error instanceof Error && error.name === "ValidationError") {
      return { success: false, message: error.message };
    }

    console.error("[createBooking]", error);
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
