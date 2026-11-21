import Hero from "@/components/Hero";
import EventModal from "@/components/EventModal";
import Timetable from "@/components/Timetable";

export default function Page() {
  return (
    <main>
      <Hero />
      <Timetable />
      <section className="next-section" id="register">
        <p className="meta">03 // DEAL MANIFEST</p>
        <h2>Take your seat at the table.</h2>
        <a href="#top" className="btn primary" style={{ justifySelf: "center" }}>BE PART OF THE SUMMIT →</a>
      </section>
      <EventModal />
    </main>
  );
}
