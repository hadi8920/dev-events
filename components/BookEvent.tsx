"use client";
import { useActionState, useEffect } from "react";
import posthog from "posthog-js";
import { createBooking, type BookingState } from "@/lib/actions/booking.actions";

const initialState: BookingState = { success: false, message: "" };

const BookEvent = ({ eventId, slug }: { eventId: string; slug: string }) => {
  const [state, formAction, pending] = useActionState(createBooking, initialState);

  useEffect(() => {
    if (state.success) {
      posthog.capture("event_booked", { event_id: eventId, event_slug: slug });
    }
  }, [state.success, eventId, slug]);

  return (
    <div id="book-event">
      {state.success ? (
        <p className="text-sm">{state.message}</p>
      ) : (
        <form action={formAction}>
          <input type="hidden" name="eventId" value={eventId} />
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {state.message && <p className="form-error">{state.message}</p>}

          <button type="submit" className="button-submit" disabled={pending}>
            {pending ? "Booking..." : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
};

export default BookEvent;
