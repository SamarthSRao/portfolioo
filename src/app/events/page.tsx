import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import EventsClient from "@/components/hacker/EventsClient";
import { EVENTS, formatLongDate } from "@/config/garden";

export const metadata: Metadata = {
  title: "Events",
  description: "Meetups, hackathons, conferences, and community hangouts in BLR and beyond.",
};

export default function EventsPage() {
  const latestPast = [...EVENTS]
    .filter((e) => e.status === "past")
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate))[0];

  return (
    <HackerShell
      parent={{ href: "/", label: "Home" }}
      updated={latestPast ? formatLongDate(latestPast.isoDate) : undefined}
    >
      <EventsClient />
    </HackerShell>
  );
}

