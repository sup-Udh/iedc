import Hero from "@/components/Hero";
import EventModal from "@/components/EventModal";
import Timetable from "@/components/Timetable";
import JoinLink from "@/components/JoinLink";

export default function Page() {
  return (
    <main>
      <Hero />
      <Timetable />
      <section className="next-section" id="register">
        <p className="meta">03 // DEAL MANIFEST</p>
        <h2>Take your seat at the table.</h2>
        <JoinLink className="btn primary" style={{ justifySelf: "center" }}>PICK YOUR EVENTS →</JoinLink>
      </section>
      <EventModal />
    </main>
  );
}
