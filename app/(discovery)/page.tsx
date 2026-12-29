import type { Metadata } from "next";
import { shows } from "../shows";
import { DiscoveryExperience } from "../_components/discovery/discovery-experience";

export const metadata: Metadata = {
  title: "Now showing",
  description: "Discover films now showing at CineBook and book your seats.",
};

export default function Home() {
  return <DiscoveryExperience shows={shows} />;
}
