import { CapabilityPanel } from "./capability-panel";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function AboutSection() {
  return (
    <section className="section shell about-section" id="about" aria-labelledby="about-title">
      <div className="section-intro"><SectionLabel>About</SectionLabel></div>
      <Reveal className="about-copy">
        <h2 id="about-title">I learn by building something, taking it apart, then asking why the result differs from what I expected.</h2>
        <p>My background is moving from data analysis and machine learning experiments toward AI engineering focused on retrieval, evaluation, and decision systems that can be inspected.</p>
        <p>I am interested in AI, but what keeps me curious is the human side: how technology is understood, trusted, used, and eventually becomes part of someone&apos;s life.</p>
        <CapabilityPanel />
      </Reveal>
    </section>
  );
}
