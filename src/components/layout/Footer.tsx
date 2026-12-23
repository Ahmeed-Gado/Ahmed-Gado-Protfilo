import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="on-red bg-red text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/40 py-6 pr-24">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
        <a href="#top" className="underline-draw py-2 font-medium">Back to top</a>
      </div>
    </footer>
  );
}
