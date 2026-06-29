import { useState } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Uses", href: "#uses" },
  { label: "Specs", href: "#specs" },
  { label: "FAQ", href: "#faq" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        data-mobile-menu-btn
        onClick={() => setOpen(!open)}
        className="flex min-h-12 min-w-12 items-center justify-center sm:hidden"
        aria-expanded={open}
        aria-label="Menu"
      >
        <span className={`block h-0.5 w-5 bg-text transition-all ${open ? "rotate-45 translate-y-0.5" : ""}`} />
        <span className={`block h-0.5 w-5 bg-text transition-all mt-1 ${open ? "-rotate-45 -translate-y-0.5" : ""}`} />
      </button>
      {open && (
        <div
          data-mobile-menu
          className="absolute left-0 right-0 top-full border-t border-surface-elevated bg-surface px-4 pb-6 pt-4 shadow-lg sm:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-text-muted transition-colors hover:text-text"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.amazon.com/Outdoor-Solar-Bucket-Women-Fishing/dp/B0D2WXYW14/"
            target="_blank"
            rel="noopener sponsored"
            className="mt-4 block rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Buy on Amazon
          </a>
        </div>
      )}
    </>
  );
}
