import { connection } from "next/server";
import connectDB from "@/lib/mongodb";
import { Booking, Event } from "@/database";

// Plain, serializable shape of an event that can be passed to Client Components
export interface EventData {
  _id: string;
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// Converts Mongoose documents (ObjectIds, Dates) into plain JSON values
const serialize = <T>(value: unknown): T => JSON.parse(JSON.stringify(value));

/**
 * Event data is read from MongoDB at request time so newly created events and
 * bookings show up immediately. `connection()` tells Next.js not to prerender it.
 */
export async function getAllEvents(limit?: number): Promise<EventData[]> {
  await connection();
  await connectDB();

  const query = Event.find().sort({ createdAt: -1 }).select("-__v");
  if (limit) query.limit(limit);

  return serialize(await query.lean());
}

export async function getEventBySlug(slug: string): Promise<EventData | null> {
  await connection();
  await connectDB();

  const event = await Event.findOne({ slug }).select("-__v").lean();
  return event ? serialize(event) : null;
}

export async function getSimilarEventsBySlug(slug: string): Promise<EventData[]> {
  await connection();
  await connectDB();

  const event = await Event.findOne({ slug }).select("_id tags").lean<{ _id: unknown; tags: string[] }>();
  if (!event) return [];

  const similarEvents = await Event.find({ _id: { $ne: event._id }, tags: { $in: event.tags } })
    .sort({ createdAt: -1 })
    .limit(3)
    .select("-__v")
    .lean();

  return serialize(similarEvents);
}

export async function getBookingCount(eventId: string): Promise<number> {
  await connection();
  await connectDB();

  return Booking.countDocuments({ eventId });
}
