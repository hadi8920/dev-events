import { Suspense } from "react";
import EventDetails from "@/components/EventDetails";

const EventDetailsPage = ({ params }: PageProps<"/events/[slug]">) => {
  return (
    <Suspense fallback={<p className="text-light-200">Loading event...</p>}>
      {params.then(({ slug }) => (
        <EventDetails slug={slug} />
      ))}
    </Suspense>
  );
};

export default EventDetailsPage;
