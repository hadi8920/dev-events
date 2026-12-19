import { Suspense } from "react";
import type { Metadata } from "next";
import EventGrid from "@/components/EventGrid";
import { getAllEvents } from "@/lib/data/events";

export const metadata: Metadata = {
  title: "All Events",
  description: "Browse every upcoming developer event on DevEvent.",
};

async function AllEvents() {
  const events = await getAllEvents();

  return <EventGrid events={events} />;
}

const EventsPage = () => {
  return (
    <section id="home">
      <h1 className="text-center">All Events</h1>
      <p className="subheading">Find your next conference, meetup or hackathon</p>

      <div className="mt-16">
        <Suspense fallback={<p className="text-light-200">Loading events...</p>}>
          <AllEvents />
        </Suspense>
      </div>
    </section>
  );
};

export default EventsPage;
