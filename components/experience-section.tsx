import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { site } from "@/data/site";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

export function ExperienceSection() {
  return (
    <section className="section shell experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-intro"><Reveal><SectionLabel>EXPERIENCE</SectionLabel><h2 id="experience-title">Experience across machine learning, data, and technical training.</h2><p>A progression from data quality and training delivery toward applied AI engineering.</p><a className="text-link experience-source" href={site.links.linkedin} target="_blank" rel="noreferrer">View public role history on LinkedIn <ArrowUpRight size={15} /></a></Reveal></div>
      <div className="timeline">{experience.map((item, index) => <Reveal key={`${item.organization}-${item.period}`} className="timeline-item" delay={index * 0.05}><span className="timeline-period">{item.period}<small>{item.kind}</small></span><div><h3>{item.role}</h3><p className="timeline-org">{item.organization}{item.location ? ` · ${item.location}` : ""}</p></div></Reveal>)}</div>
      <div className="credentials"><div id="education"><span className="eyebrow">EDUCATION</span><h3>{education.school}</h3><p>{education.program}</p><p>{education.period} / {education.note}</p></div><div><span className="eyebrow">CERTIFICATIONS / LEARNING</span><ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
    </section>
  );
}
