import { Suspense } from "react";
import Link from "next/link";
import EventGrid from "@/components/EventGrid";
import ExploreBtn from "@/components/ExploreBtn";
import { getAllEvents } from "@/lib/data/events";

async function FeaturedEvents() {
  const events = await getAllEvents(6);

  return <EventGrid events={events} />;
}

const page = () => {
  return (
    <section id="home">
      <h1 className="text-center">The Hub for Every Dev <br /> Event You Can&apos;t Miss</h1>
      <p className="subheading">Hackathons, Meetups and Conferences, All in One Place</p>

      <ExploreBtn />

      <div id="events" className="mt-20 space-y-7 scroll-mt-24">
        <div className="flex items-center justify-between gap-4">
          <h3>Featured Events</h3>
          <Link href="/events" className="text-primary text-sm hover:underline">
            View all
          </Link>
        </div>
        <Suspense fallback={<p className="text-light-200">Loading events...</p>}>
          <FeaturedEvents />
        </Suspense>
      </div>
    </section>
  );
};

export default page;
