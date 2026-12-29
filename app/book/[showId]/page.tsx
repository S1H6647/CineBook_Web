import { Suspense } from "react";
import { notFound } from "next/navigation";
import { shows } from "../../shows";
import Booking from "../booking";
export function generateStaticParams() {
  return shows.map((show) => ({ showId: show.id }));
}
export default function Page(props: PageProps<"/book/[showId]">) {
  return (
    <Suspense fallback={<main className="h-dvh bg-base" />}>
      <ShowPage {...props} />
    </Suspense>
  );
}
async function ShowPage({ params }: { params: Promise<{ showId: string }> }) {
  const { showId } = await params;
  const show = shows.find((s) => s.id === showId);
  if (!show) notFound();
  return <Booking key={show.id} show={show} />;
}
