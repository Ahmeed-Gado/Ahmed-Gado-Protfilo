import { profile } from "@/content/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "WhatsApp", href: profile.whatsapp },
];

export function Contact() {
  return (
    <section id="contact" className="on-red bg-red text-white">
      <div className="wrap flex min-h-svh flex-col justify-between gap-16 pb-14 pt-32 md:pt-40">
        <h2 data-lines className="display display-xl">Let&apos;s build something <span className="serif">extraordinary.</span></h2>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-lg">{profile.availability}.</p>
            <a href={`mailto:${profile.email}`} className="underline-draw display mt-3 inline-block text-[clamp(1.5rem,4.6vw,4.5rem)] leading-tight">{profile.email}</a>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-1 text-lg font-medium md:col-span-4 md:justify-end">
            {links.map((link) => <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer" className="underline-draw inline-block py-2">{link.label}</a></li>)}
            <li><a href={profile.resume.href} download={profile.resume.filename} className="underline-draw inline-block py-2">Resume</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
