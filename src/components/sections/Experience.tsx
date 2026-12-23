import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { certificates, education, roles } from "@/content/career";
import { profile } from "@/content/profile";

function Timeline() {
  return (
    <ol className="relative mt-16 md:mt-24">
      <span data-draw aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-0.5 bg-red md:left-1/4" />
      {roles.map((role) => (
        <li key={role.company} className="relative grid gap-3 pb-16 pl-7 last:pb-4 md:grid-cols-4 md:gap-0 md:pl-0">
          <span aria-hidden="true" className={`absolute -left-[5px] top-2 size-3 rounded-full border-2 border-red md:left-[calc(25%-5px)] ${role.current ? "bg-red" : "bg-paper"}`} />
          <div className="md:pr-8">
            <p className="font-semibold tabular-nums">{role.period}</p>
            <p className="text-muted">{role.place}</p>
          </div>
          <div className="md:col-span-3 md:pl-12">
            <h3 className="display display-sm">{role.title}</h3>
            <p className="serif mt-2 text-2xl text-red">
              {role.href ? <a href={role.href} target="_blank" rel="noopener noreferrer" className="underline-draw">{role.company}</a> : role.company}
            </p>
            <ul className="mt-5 max-w-[66ch] space-y-3 text-lg leading-relaxed text-muted">
              {role.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Education() {
  return (
    <div className="mt-24 grid gap-10 md:mt-36 md:grid-cols-12">
      <div className="relative md:col-span-8">
        <h3 className="font-semibold">Education</h3>
        <p data-lines className="display display-lg mt-4">{education.degree}</p>
        <p className="hand mt-4 -rotate-2 text-5xl md:absolute md:-bottom-12 md:right-0 md:mt-0">{education.honour}!</p>
      </div>
      <div className="space-y-2 text-lg md:col-span-3 md:col-start-10 md:self-end">
        <p className="font-semibold">{education.school}</p>
        <p className="tabular-nums text-muted">{education.period}</p>
        <p className="leading-relaxed text-muted">{education.project}</p>
      </div>
    </div>
  );
}

function Certificates() {
  return (
    <div className="mt-24 md:mt-40">
      <h3 className="display display-sm">Certificates</h3>
      <ul data-stagger className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((certificate) => (
          <li key={certificate.title}>
            <a href={certificate.href} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="block overflow-hidden border border-line">
                <Image src={certificate.image} alt="" width={1000} height={760} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
              </span>
              <span className="mt-4 block text-lg font-semibold leading-snug">{certificate.title}</span>
              <span className="mt-1 block text-muted">{certificate.issuer}, {certificate.year}</span>
              <span className="mt-2 inline-flex items-center gap-1 font-medium text-red"><span className="underline-draw">{certificate.verifiable ? "Verify on Coursera" : "View certificate"}</span><ArrowUpRight size={16} aria-hidden="true" /></span>
            </a>
          </li>
        ))}
      </ul>
      <h3 className="display display-sm mt-20">Languages</h3>
      <dl className="mt-6 flex flex-wrap gap-x-16 gap-y-5 text-lg">
        {profile.languages.map((language) => (
          <div key={language.name}><dt className="font-semibold">{language.name}</dt><dd className="text-muted">{language.level}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="wrap py-24 md:py-40">
      <h2 data-lines className="display display-lg md:ml-[25%] md:pl-12">Experience and <span className="serif">education</span></h2>
      <Timeline />
      <Education />
      <Certificates />
    </section>
  );
}
