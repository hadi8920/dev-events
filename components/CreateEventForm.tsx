"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";

const toList = (value: FormDataEntryValue | null, separator: string | RegExp) =>
  String(value ?? "")
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);

const CreateEventForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const tags = toList(formData.get("tags"), ",");
    const agenda = toList(formData.get("agenda"), /\r?\n/);

    if (tags.length === 0 || agenda.length === 0) {
      setError("Please add at least one tag and one agenda item.");
      return;
    }

    // The API expects tags and agenda as JSON-encoded arrays
    formData.set("tags", JSON.stringify(tags));
    formData.set("agenda", JSON.stringify(agenda));

    setSubmitting(true);
    try {
      const response = await fetch("/api/events", { method: "POST", body: formData });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Failed to create event.");
        return;
      }

      posthog.capture("event_created", { event_slug: data.event.slug });
      router.push(`/events/${data.event.slug}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="create-event" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" maxLength={100} placeholder="Next.js Conf 2027" required />
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={3} maxLength={1000} placeholder="What is this event about?" required />
      </div>

      <div className="field">
        <label htmlFor="overview">Overview</label>
        <textarea id="overview" name="overview" rows={3} maxLength={500} placeholder="A short summary for attendees" required />
      </div>

      <div className="field">
        <label htmlFor="image">Banner Image</label>
        <input id="image" name="image" type="file" accept="image/*" required />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="venue">Venue</label>
          <input id="venue" name="venue" placeholder="Moscone Center" required />
        </div>
        <div className="field">
          <label htmlFor="location">Location</label>
          <input id="location" name="location" placeholder="San Francisco, CA" required />
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="time">Start Time</label>
          <input id="time" name="time" type="time" required />
        </div>
        <div className="field">
          <label htmlFor="mode">Mode</label>
          <select id="mode" name="mode" defaultValue="offline" required>
            <option value="offline">Offline</option>
            <option value="online">Online</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="audience">Audience</label>
          <input id="audience" name="audience" placeholder="Frontend developers" required />
        </div>
        <div className="field">
          <label htmlFor="organizer">Organizer</label>
          <input id="organizer" name="organizer" placeholder="Who is hosting this event?" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="agenda">Agenda (one item per line)</label>
        <textarea id="agenda" name="agenda" rows={4} placeholder={"09:00 Keynote\n10:30 Workshops\n13:00 Networking lunch"} required />
      </div>

      <div className="field">
        <label htmlFor="tags">Tags (comma separated)</label>
        <input id="tags" name="tags" placeholder="react, nextjs, frontend" required />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? "Creating event..." : "Create Event"}
      </button>
    </form>
  );
};

export default CreateEventForm;
