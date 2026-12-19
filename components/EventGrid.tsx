import Link from "next/link";
import EventCard from "@/components/EventCard";
import type { EventData } from "@/lib/data/events";

interface Props {
  events: EventData[];
  emptyMessage?: string;
}

const EventGrid = ({ events, emptyMessage = "No events yet." }: Props) => {
  if (events.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyMessage}</p>
        <Link href="/events/create">Create the first event</Link>
      </div>
    );
  }

  return (
    <ul className="events">
      {events.map((event) => (
        <li className="list-none" key={event.slug}>
          <EventCard {...event} />
        </li>
      ))}
    </ul>
  );
};

export default EventGrid;
