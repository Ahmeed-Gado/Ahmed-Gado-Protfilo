import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/profile";

export function About() {
  return (
    <section id="about" className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-40">
      <div className="relative md:col-span-5">
        <div className="overflow-hidden">
          <Image data-parallax src="/about/portrait.webp" alt="Portrait of Ahmed Gado in a white turtleneck and black blazer" width={704} height={1000} sizes="(min-width: 768px) 40vw, 100vw" className="w-full scale-[1.09]" />
        </div>
        <p className="hand absolute -bottom-8 right-4 -rotate-6 text-4xl md:-right-12 md:bottom-16 md:bg-paper md:px-4 md:py-2 md:text-5xl">based in Cyberjaya</p>
      </div>
      <div className="mt-6 md:col-span-6 md:col-start-7 md:mt-0 md:self-end">
        <h2 data-lines className="display display-lg">A developer who tests the <span className="serif">denied</span> cases too</h2>
        <div data-stagger className="mt-10 max-w-[58ch] space-y-5 text-lg leading-relaxed text-muted">
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <a href={profile.resume.href} download={profile.resume.filename} className="btn mt-10">Download resume <ArrowDown size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
