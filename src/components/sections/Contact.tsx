import { ContactIcon, type ContactIconName } from "@/components/ui/ContactIcon";
import { profile } from "@/content/profile";

const links: { label: ContactIconName; href: string; download?: string }[] = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "WhatsApp", href: profile.whatsapp },
  { label: "Resume", href: profile.resume.href, download: profile.resume.filename },
];

export function Contact() {
  return (
    <section id="contact" className="on-red bg-red text-white">
      <div className="wrap flex min-h-svh flex-col justify-between gap-16 pb-28 pt-32 md:pt-40">
        <h2 data-lines className="display display-xl">Let&apos;s build something <span className="serif">extraordinary.</span></h2>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-lg">{profile.availability}.</p>
            <a href={`mailto:${profile.email}`} className="underline-draw display mt-3 inline-block text-[clamp(1.5rem,4.6vw,4.5rem)] leading-tight">{profile.email}</a>
          </div>
          <ul className="grid grid-cols-2 gap-3 font-medium md:col-span-4 md:grid-cols-1 lg:grid-cols-2 xl:text-lg">
            {links.map(({ label, href, download }) => (
              <li key={label}>
                <a href={href} {...(download ? { download } : { target: "_blank", rel: "noopener noreferrer" })} className="flex min-h-14 items-center gap-2.5 rounded-xl bg-white px-3 text-ink transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none sm:gap-3 sm:px-4">
                  <ContactIcon name={label} />{label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
