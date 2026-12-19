# DevEvent

**A full-stack hub for developer events (conferences, meetups and hackathons), built with Next.js 16, React 19, MongoDB and Cloudinary.**

Browse upcoming events, read the agenda, book a spot with your email, and publish your own events with an image upload, all in a single Next.js app that handles both the frontend and the backend.

---

## Features

- **Event discovery:** featured events on the homepage and a full `/events` listing
- **Rich event pages:** description, overview, date and time, venue, mode (online / offline / hybrid), audience, agenda, organizer and tags
- **Bookings:** reserve a spot with your email using a Server Action, with a live booking counter and one booking per email per event
- **Create events:** a form with image upload; images are stored on Cloudinary and event data in MongoDB
- **Similar events:** recommendations based on shared tags
- **Fast by default:** Partial Prerendering serves a static shell instantly and streams in fresh data
- **Polished UX:** loading states, custom 404 and error pages, and an animated WebGL background
- **Analytics:** custom product events tracked with PostHog (optional)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Database | MongoDB + Mongoose |
| Media storage | Cloudinary |
| Analytics | PostHog |
| Graphics | OGL (WebGL) |

## How It Works

```mermaid
flowchart LR
    Browser["Browser"]

    subgraph Next["Next.js app"]
        Pages["Server Components<br/>/ , /events , /events/[slug]"]
        Action["Server Action<br/>createBooking"]
        API["Route Handlers<br/>/api/events"]
    end

    Browser -- "page requests" --> Pages
    Browser -- "booking form" --> Action
    Browser -- "create-event form" --> API

    Pages -- "read events and bookings" --> DB[("MongoDB")]
    Action -- "save booking" --> DB
    API -- "save event" --> DB
    API -- "upload image" --> CDN["Cloudinary"]
```

- **Reading data:** pages are Server Components that query MongoDB directly. `connection()` keeps data fresh on every request, and `<Suspense>` streams it into a prerendered static shell (Partial Prerendering).
- **Booking:** the form posts to a Server Action through React 19's `useActionState`. It validates the email, saves the booking (a unique index blocks duplicates) and refreshes the page so the counter updates. It also works without JavaScript.
- **Creating events:** the form sends `multipart/form-data` to `POST /api/events`. The handler validates the fields and checks for duplicates first, then uploads the image to Cloudinary and saves the event. Mongoose hooks generate the URL slug and normalize the date and time.

## Getting Started

### Prerequisites

- Node.js 20.6 or newer
- A MongoDB database (for example a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- A [Cloudinary](https://cloudinary.com) account (needed only to create events with images)
- A [PostHog](https://posthog.com) project (optional)

### 1. Install

```bash
git clone https://github.com/hadi8920/dev-events.git
cd dev-events
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```dotenv
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=   # optional
```

> Copy the **revealed** API secret from Cloudinary (Settings → API Keys, click the eye icon). Pasting the masked `**********` value causes `Invalid Signature` errors.

### 3. Add sample data (optional)

```bash
npm run seed
```

Inserts 9 sample events. It is safe to run again because events are upserted by slug.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (with type checking) |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Insert sample events into MongoDB |

## Routes

### Pages

| Route | Description |
| --- | --- |
| `/` | Hero and latest featured events |
| `/events` | All events |
| `/events/create` | Create-event form |
| `/events/[slug]` | Event details, booking form and similar events |

### API

| Method | Route | Description | Responses |
| --- | --- | --- | --- |
| `GET` | `/api/events` | List all events | `200`, `500` |
| `POST` | `/api/events` | Create an event (`multipart/form-data`: event fields, JSON-encoded `tags` and `agenda` arrays, and an `image` file) | `201`, `400`, `409`, `502` |
| `GET` | `/api/events/[slug]` | Get a single event | `200`, `400`, `404` |

## Project Structure

```text
app/
  api/events/          REST API (list, create, get by slug)
  events/              All events, create event and event detail pages
  layout.tsx           Root layout, fonts, navbar and background
  error.tsx            Error boundary
  not-found.tsx        Custom 404 page
components/            UI components (EventCard, EventDetails, BookEvent, CreateEventForm, ...)
database/              Mongoose models (Event, Booking) with validation and hooks
lib/
  data/                Server-side data access (MongoDB queries)
  actions/             Server Actions (bookings)
  mongodb.ts           Cached database connection
scripts/seed.mjs       Sample data seeder
public/                Images and icons
```

## Roadmap

- [ ] Authentication, so only signed-in users can create events
- [ ] Search and filters (tag, date, mode)
- [ ] Email confirmation for bookings
- [ ] Deploy to Vercel

## License

This project was built for learning purposes and is free to use as a reference.
