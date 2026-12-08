import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Reveal>
          <p className="hero-status"><span aria-hidden="true" /> {site.hero.availability}</p>
          <h1 id="hero-title"><span>{site.hero.title}</span><span>{site.hero.titleLine}</span><em>{site.hero.titleAccent}</em></h1>
          <p className="hero-intro">{site.hero.intro}</p>
          <div className="hero-actions">
            <Link href="#work" className="button button-primary">View work <ArrowUpRight size={16} /></Link>
            <a href="/cv/muhamad-irfan-afriyansyah-cv.pdf" className="text-link" download><Download size={16} /> Download CV</a>
          </div>
        </Reveal>
      </div>
      <Reveal className="hero-visual" delay={0.1} direction="right">
        <div className="hero-workspace">
          <Image src="/images/profile/irfan-profile.webp" alt="Portrait of Muhamad Irfan Afriyansyah" fill preload sizes="(max-width: 900px) 100vw, 520px" />
        </div>
        <div className="hero-facts">
          <div><span>Based in</span><strong>Tangerang, Indonesia</strong></div>
          <div><span>Target roles</span><strong>AI Engineer / LLM Engineer / GenAI Engineer</strong></div>
          <div><span>Focus</span><strong>{site.hero.focus}</strong></div>
        </div>
      </Reveal>
    </section>
  );
}
