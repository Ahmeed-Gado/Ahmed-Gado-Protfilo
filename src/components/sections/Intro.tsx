import { profile } from "@/content/profile";

/** Slides up over the white laptop screen, so the hero's last frame and this section read as one surface. */
export function Intro() {
  return (
    <section id="intro" className="relative z-10 -mt-[100svh] motion-reduce:mt-0">
      <div className="wrap flex min-h-svh flex-col justify-center py-28">
        <p className="hand mb-4 -rotate-3 self-start text-[clamp(2.4rem,4.4vw,4.2rem)] md:ml-[8%]">hi, I&apos;m Ahmed</p>
        <h2 data-lines className="display display-xl">
          I build full-stack software and <span className="serif text-red">review every line</span> before it ships.
        </h2>
        <div data-stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12">
          <p className="max-w-[34ch] text-lg leading-relaxed text-muted md:col-span-5 md:col-start-6 md:text-xl">
            Most recently I built the CRM and HRM modules of a production ERP platform, and wired a palm vein scanner into its HR attendance.
          </p>
          <p className="border-l-2 border-red pl-5 font-medium md:col-span-2 md:self-start">{profile.availability}</p>
        </div>
      </div>
    </section>
  );
}
