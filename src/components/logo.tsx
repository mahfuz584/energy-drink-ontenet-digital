export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#home"
      aria-label="Nitro, back to top"
      className={`font-display text-2xl leading-none font-black tracking-tight text-accent italic ${className}`}
    >
      N<span className="lowercase">i</span>TRO
    </a>
  );
}
