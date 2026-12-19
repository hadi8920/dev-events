# DevEvent

DevEvent is a full-stack developer event hub built with Next.js. It showcases developer conferences, meetups, hackathons, and similar events, with event details, agendas, organizers, tags, and related-event recommendations.

## Features

- Browse featured events on the homepage and every event on `/events`
- View event descriptions, schedules, venues, audiences, and agendas
- Book a spot with your email (Server Action + `useActionState`, one booking per email per event)
- Create events from `/events/create` with Cloudinary image uploads
- Discover events with similar tags
- Partial Prerendering with Cache Components: static shell + streamed, always-fresh data
- Custom 404 and error pages
- Store events and bookings with MongoDB and Mongoose
- Analyze frontend usage with PostHog (optional)

## Tech Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- MongoDB and Mongoose
- Cloudinary
- PostHog

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- A MongoDB database
- A Cloudinary account for event image uploads
- An optional PostHog project

### Installation

```bash
git clone https://github.com/hadi8920/dev-events.git
cd dev-events
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` in the project root and replace the placeholders with your values.

`MONGODB_URI` is required for database-backed routes. PostHog analytics are optional and are skipped when `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` is empty.

Cloudinary must be configured through `CLOUDINARY_URL` or separate `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` environment variables.

### Seed Sample Events (optional)

```bash
npm run seed
```

Adds 9 sample events to your database. It is safe to re-run because events are upserted by slug.

### Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Insert sample events into MongoDB |

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero and the latest featured events |
| `/events` | All events |
| `/events/create` | Form to create a new event |
| `/events/[slug]` | Event details, booking form, and similar events |

## API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/events` | List events |
| `POST` | `/api/events` | Create an event with an image |
| `GET` | `/api/events/[slug]` | Fetch an event by slug |

A `POST /api/events` request expects `multipart/form-data` with event fields, a JSON-encoded `tags` array, a JSON-encoded `agenda` array, and an `image` file.

## Project Structure

```text
app/
  api/events/       Event API routes
  events/           All events, create event, and event details routes
components/         Reusable UI components
database/           Mongoose event and booking models
lib/
  data/             Server-side data fetching (MongoDB queries)
  actions/          Server Actions (bookings)
public/             Images and icons
scripts/            Database seed script
```
