import type { ReactNode } from "react";
import { SOCIAL_LINKS, type SocialLink } from "@/lib/site";

const ICONS: Record<SocialLink["id"], ReactNode> = {
  facebook: (
    <path d="M13.4 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.8.3-1.4 1.5-1.4h1.4V5.1C16 5 15.2 5 14.3 5c-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.9h2.4V21z" />
  ),
  instagram: (
    <>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.1" />
    </>
  ),
  x: (
    <path d="M17.3 4.5h2.6l-5.7 6.5 6.7 8.5h-5.2l-4.1-5.2-4.7 5.2H4.3l6.1-6.9L4 4.5h5.3l3.7 4.8zm-.9 13.4h1.4L8.5 6H7z" />
  ),
  linkedin: (
    <path d="M5.3 9.3h3V19h-3zm1.5-4.8a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5M10.2 9.3h2.9v1.3c.4-.8 1.5-1.6 3-1.6 3.1 0 3.7 2 3.7 4.6V19h-3v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V19h-3z" />
  ),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {SOCIAL_LINKS.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            className="grid size-11 place-items-center rounded-full border border-accent text-accent transition-colors duration-200 hover:bg-nitro hover:text-black"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              {ICONS[link.id]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
