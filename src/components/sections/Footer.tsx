import { navItems, profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { BackToTop, FooterLink } from "./FooterClient";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative border-t border-line pt-20 pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-[clamp(2.4rem,7vw,5rem)] leading-[0.9] tracking-[-0.04em]">
              {profile.name.split(" ")[0]} <span className="text-gradient">{profile.name.split(" ").slice(1).join(" ")}</span>
            </p>
            <p className="mt-6 max-w-[28rem] text-ink-2">{profile.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navItems.map((n) => (
                <li key={n.id}>
                  <FooterLink id={n.id}>{n.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="grid gap-2 text-sm">
              <li>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink">
                  <GitHubIcon className="size-4" /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink">
                  <LinkedInIcon className="size-3.5" /> LinkedIn
                </a>
              </li>
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`} className="text-ink-2 transition-colors hover:text-ink">
                    {profile.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-ink-3">
            © <Year /> {profile.fullName}. Designed &amp; built with care.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
