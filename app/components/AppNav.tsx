"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Gradient" },
  { href: "/box-shadow", label: "Box Shadow" },
  { href: "/react-native", label: "React Native" },
];

export default function AppNav() {
  const pathname = usePathname();

  return (
    <nav className="retro-nav" aria-label="Main navigation">
      <div className="retro-nav-inner">
        <div className="retro-brand-wrap">
          <p className="retro-brand">CSS CREATOR</p>
          <p className="retro-brand-sub">herramientas CSS para devs</p>
        </div>
        <div className="retro-links">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`retro-link ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
