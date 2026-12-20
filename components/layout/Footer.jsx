import Link from "next/link";
import Logo from "./Logo";
import Container from "../ui/Container";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/dogs", label: "Dog Breeds" },
  { href: "/cats", label: "Cat Breeds" },
  { href: "/search", label: "Search Breeds" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://www.instagram.com/", label: "Instagram" },
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://www.youtube.com/", label: "YouTube" },
  { href: "https://x.com/", label: "X" },
];

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
        {title}
      </h2>
      <ul className="mt-4 space-y-3 text-sm text-muted">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/5 bg-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Breedwise helps you discover dog and cat breeds and understand what
            life with them is really like. We are an information platform. We
            never sell or list animals.
          </p>
        </div>

        <FooterColumn title="Explore">
          {exploreLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-brand-600">
                {link.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Company">
          {companyLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-brand-600">
                {link.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Follow us">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-brand-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </FooterColumn>
      </Container>

      <div className="border-t border-ink/5">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Breedwise. All rights reserved.</p>
          <p>Adopt, don’t shop. Please support responsible pet ownership.</p>
        </Container>
      </div>
    </footer>
  );
}