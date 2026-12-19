// Seeds MongoDB with sample developer events.
// Usage: npm run seed   (reads MONGODB_URI from .env.local)
// Safe to re-run: events are upserted by slug, so nothing is duplicated.
import mongoose from "mongoose";

const events = [
  {
    title: "React Conf 2027",
    image: "/images/event1.png",
    description:
      "The official React conference returns with two days of talks from the React core team and community, covering Server Components, the React Compiler, and what's next for the library.",
    overview: "Two days of React talks, workshops, and community meetups with the people who build React.",
    venue: "Moscone Center West",
    location: "San Francisco, CA",
    date: "2027-03-15",
    time: "09:00",
    mode: "hybrid",
    audience: "Frontend and full-stack React developers",
    agenda: ["09:00 Opening keynote", "10:30 React Compiler deep dive", "13:00 Lunch and networking", "14:00 Server Components in production", "16:30 Community lightning talks"],
    organizer: "The React team at Meta, together with community volunteers who run React meetups worldwide.",
    tags: ["react", "frontend", "javascript"],
  },
  {
    title: "Next.js Summit",
    image: "/images/event2.png",
    description:
      "A one-day summit focused on building fast, full-stack apps with Next.js. Learn about Cache Components, Partial Prerendering, and deploying at scale.",
    overview: "Hands-on sessions on the App Router, caching, and shipping production Next.js apps.",
    venue: "Austin Convention Center",
    location: "Austin, TX",
    date: "2027-04-22",
    time: "10:00",
    mode: "offline",
    audience: "Developers building with Next.js",
    agenda: ["10:00 Keynote: The future of Next.js", "11:00 Cache Components explained", "13:00 Lunch", "14:00 Workshop: Server Actions", "16:00 Panel: Scaling Next.js"],
    organizer: "A community-run conference organized by Next.js developers and educators.",
    tags: ["nextjs", "react", "fullstack"],
  },
  {
    title: "JavaScript World Conference",
    image: "/images/event3.png",
    description:
      "The biggest JavaScript gathering of the year. From runtimes and tooling to frameworks and the language itself, JS World covers the entire ecosystem.",
    overview: "Everything JavaScript: language features, runtimes, tooling, and frameworks.",
    venue: "Javits Center",
    location: "New York, NY",
    date: "2027-05-08",
    time: "08:30",
    mode: "hybrid",
    audience: "JavaScript developers of all levels",
    agenda: ["08:30 Registration and coffee", "09:30 TC39: What's coming to JavaScript", "11:00 Runtimes compared", "13:00 Lunch", "14:30 Tooling workshop", "17:00 Closing party"],
    organizer: "JS World Foundation, a non-profit supporting the JavaScript community.",
    tags: ["javascript", "frontend", "nodejs"],
  },
  {
    title: "AI Innovation Hackathon",
    image: "/images/event4.png",
    description:
      "A 48-hour hackathon where teams build AI-powered products. Mentors, prizes, and API credits are provided for every participant.",
    overview: "Build an AI product in 48 hours with mentors, prizes, and free API credits.",
    venue: "Seattle Center",
    location: "Seattle, WA",
    date: "2027-06-14",
    time: "18:00",
    mode: "offline",
    audience: "Developers, designers, and AI enthusiasts",
    agenda: ["Friday 18:00 Kickoff and team formation", "Saturday 09:00 Hacking begins", "Saturday 14:00 Mentor office hours", "Sunday 12:00 Submissions close", "Sunday 15:00 Demos and awards"],
    organizer: "Seattle AI Builders, a local community of engineers working with machine learning.",
    tags: ["ai", "hackathon", "python"],
  },
  {
    title: "Web3 Developer Meetup",
    image: "/images/event5.png",
    description:
      "An evening meetup for developers exploring smart contracts, wallets, and decentralized apps. Talks are followed by open networking.",
    overview: "Evening talks on smart contracts and dApps, followed by networking.",
    venue: "The LAB Miami",
    location: "Miami, FL",
    date: "2027-07-20",
    time: "18:00",
    mode: "offline",
    audience: "Developers curious about blockchain",
    agenda: ["18:00 Doors open", "18:30 Intro to smart contracts", "19:15 Building a dApp frontend", "20:00 Networking"],
    organizer: "Miami Web3 Devs, a monthly meetup for blockchain developers.",
    tags: ["web3", "blockchain", "javascript"],
  },
  {
    title: "Full Stack Conference",
    image: "/images/event6.png",
    description:
      "A conference for developers who work across the stack: databases, APIs, frontends, and deployment, all in one place.",
    overview: "Talks and workshops covering databases, APIs, frontends, and DevOps.",
    venue: "Colorado Convention Center",
    location: "Denver, CO",
    date: "2027-08-12",
    time: "09:00",
    mode: "hybrid",
    audience: "Full-stack developers",
    agenda: ["09:00 Keynote", "10:30 Designing great APIs", "13:00 Lunch", "14:00 MongoDB schema design", "16:00 Deploying full-stack apps"],
    organizer: "Full Stack Collective, a group of engineers who run conferences across the US.",
    tags: ["fullstack", "nodejs", "mongodb"],
  },
  {
    title: "DevOps Unleashed",
    image: "/images/event1.png",
    description:
      "Learn modern DevOps practices from engineers running large-scale systems: CI/CD, containers, observability, and platform engineering.",
    overview: "Practical sessions on CI/CD, Kubernetes, observability, and platform teams.",
    venue: "McCormick Place",
    location: "Chicago, IL",
    date: "2027-09-05",
    time: "08:00",
    mode: "offline",
    audience: "DevOps, SRE, and platform engineers",
    agenda: ["08:00 Breakfast", "09:00 Platform engineering keynote", "10:30 Kubernetes in practice", "13:00 Lunch", "14:00 Observability workshop"],
    organizer: "Chicago DevOps Group, a meetup community of infrastructure engineers.",
    tags: ["devops", "cloud", "kubernetes"],
  },
  {
    title: "Cloud Native Meetup",
    image: "/images/event5.png",
    description:
      "A relaxed evening of short talks on cloud native tooling, serverless, and containers, with time to meet other local developers.",
    overview: "Short talks on serverless, containers, and cloud tooling.",
    venue: "Portland Tech Hub",
    location: "Portland, OR",
    date: "2027-10-15",
    time: "18:30",
    mode: "online",
    audience: "Cloud and backend developers",
    agenda: ["18:30 Welcome", "18:45 Serverless patterns", "19:30 Containers 101", "20:15 Q&A and networking"],
    organizer: "Cloud Native Portland, a community chapter for cloud developers.",
    tags: ["cloud", "devops", "serverless"],
  },
  {
    title: "Frontend Masters Conference",
    image: "/images/event6.png",
    description:
      "A conference dedicated to the craft of frontend development: CSS, accessibility, performance, and design systems.",
    overview: "Deep dives into CSS, accessibility, performance, and design systems.",
    venue: "Music City Center",
    location: "Nashville, TN",
    date: "2027-11-28",
    time: "09:00",
    mode: "hybrid",
    audience: "Frontend developers and UI engineers",
    agenda: ["09:00 Keynote: The state of CSS", "10:30 Accessibility that scales", "13:00 Lunch", "14:00 Web performance workshop", "16:00 Design systems panel"],
    organizer: "Frontend Masters community, educators who teach frontend engineering.",
    tags: ["frontend", "css", "react"],
  },
];

const slugify = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Add it to .env.local first.");
  process.exit(1);
}

await mongoose.connect(uri);
const collection = mongoose.connection.db.collection("events");
const now = new Date();

for (const event of events) {
  const slug = slugify(event.title);
  await collection.updateOne(
    { slug },
    { $set: { ...event, slug, updatedAt: now }, $setOnInsert: { createdAt: now } },
    { upsert: true },
  );
  console.log(`Seeded: ${event.title} (/events/${slug})`);
}

await mongoose.disconnect();
console.log(`Done. ${events.length} events are in the database.`);
