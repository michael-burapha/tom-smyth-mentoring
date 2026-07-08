import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-primary/[0.08] bg-primary text-white">
      <Container className="py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold tracking-tight">
              Tom Smyth
              <span className="ml-1.5 font-normal text-white/50">Mentoring</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              The business can only grow as far as the person leading it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
                Explore
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {navLinks.slice(0, 4).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
                More
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {navLinks.slice(4).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
                Connect
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <Link
                    href="/book-a-call"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Book a Call
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:hello@tomsmythmentoring.com"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    hello@tomsmythmentoring.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tom Smyth Mentoring. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
