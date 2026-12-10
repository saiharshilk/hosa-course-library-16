import { Nav } from "./landing/Nav";
import { Hero } from "./landing/Hero";
import { How } from "./landing/How";
import { EventsTable } from "./landing/EventsTable";
import { Clinic } from "./landing/Clinic";
import { Closing } from "./landing/Closing";
import { SiteFooter } from "./landing/SiteFooter";

export function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <How />
        <EventsTable />
        <Clinic />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}
