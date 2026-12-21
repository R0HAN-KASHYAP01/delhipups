import Link from "next/link";
import Logo from "./Logo";
import Container from "../ui/Container";
import { InstagramIcon, FacebookIcon } from "../ui/SocialIcons";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/dogs", label: "Dog Breeds" },
  { href: "/cats", label: "Cat Breeds" },
  { href: "/services", label: "Pet Services" },
  { href: "/search", label: "Search Breeds" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.instagram.com/delhipups",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    href: "https://www.facebook.com/share/1cHx8oSdSb/",
    label: "Facebook",
    icon: FacebookIcon,
  },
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
            DelhiPups helps you discover dog and cat breeds and understand what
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
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-brand-600"
              >
                <Icon />
                {label}
              </a>
            </li>
          ))}
        </FooterColumn>
      </Container>

      <div className="border-t border-ink/5">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} DelhiPups. All rights reserved.</p>
          <p>Adopt, don’t shop. Please support responsible pet ownership.</p>
        </Container>
      </div>
    </footer>
  );
}