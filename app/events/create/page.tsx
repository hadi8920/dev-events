import type { Metadata } from "next";
import CreateEventForm from "@/components/CreateEventForm";

export const metadata: Metadata = {
  title: "Create Event",
  description: "Share a developer event with the community.",
};

const CreateEventPage = () => {
  return (
    <section id="home" className="mx-auto w-full max-w-3xl">
      <h1 className="text-center">Create an Event</h1>
      <p className="subheading">Share a conference, meetup or hackathon with the community</p>

      <div className="mt-12">
        <CreateEventForm />
      </div>
    </section>
  );
};

export default CreateEventPage;
