import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectFrontmatter } from "@/lib/schemas";
import { Reveal } from "./reveal";

export function ProjectRow({ project, index }: { project: ProjectFrontmatter; index: number }) {
  return (
    <Reveal className={`project-row ${index % 2 ? "project-row-reverse" : ""}`} role="listitem">
      <div className="project-thumb"><Image src={project.cover} alt={`Editorial cover diagram for ${project.title}`} fill sizes="(max-width: 700px) 100vw, 55vw" /></div>
      <div className="project-row-copy">
        <div className="meta-line"><span>{project.status}</span><span>{project.year}</span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-evidence"><span>Public proof</span><ul>{project.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <p className="project-role">{project.role.join(" / ")}</p>
        <p className="project-tech">{project.technologies.join(", ")}</p>
        <div className="project-links">
          <Link className="arrow-link" href={`/work/${project.slug}`} prefetch={false}>Read case study<span className="sr-only">: {project.title}</span> <ArrowUpRight size={16} /></Link>
          <a className="text-link" href={project.repository} target="_blank" rel="noreferrer"><Github size={15} /> GitHub<span className="sr-only"> repository for {project.title}</span></a>
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> Live demo<span className="sr-only"> for {project.title}</span></a>}
        </div>
      </div>
    </Reveal>
  );
}
