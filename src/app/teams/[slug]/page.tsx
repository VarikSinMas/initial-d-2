import { getTeamBySlug } from "@/data/teams";
import { notFound } from "next/navigation";
import TeamPageClient from "./TeamPageClient";

export default function TeamPage({ params }: { params: { slug: string } }) {
  const team = getTeamBySlug(params.slug);

  if (!team) {
    notFound();
  }

  return <TeamPageClient team={team} />;
}