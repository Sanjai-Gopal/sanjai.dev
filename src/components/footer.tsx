import { Icons } from "@/components/icons";
import { sanjaiProfile } from "@/data/sanjai-profile";
import { Globe, Mail } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  {
    label: "GitHub",
    href: sanjaiProfile.github,
    icon: Icons.github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: sanjaiProfile.linkedin,
    icon: Icons.linkedin,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${sanjaiProfile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Website",
    href: sanjaiProfile.url,
    icon: Globe,
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 pt-10 pb-28 text-center">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 sm:px-6">
        <div className="flex flex-col items-center gap-1.5">
          <p className="font-display text-lg font-semibold tracking-tight text-foreground">
            Sanjai
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground">
            AI &amp; Full-Stack Systems Engineer · SKCET · heysanjai.cv
          </p>
        </div>

        <div className="flex items-center gap-3">
          {footerLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3d8be8]/60 hover:text-[#3d8be8]"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Sanjai</span>
          <span>·</span>
          <Link
            href="/resume"
            className="underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground"
          >
            View ATS Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
