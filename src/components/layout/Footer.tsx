import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faLocationDot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faFacebook, faPinterest } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";

const footerLinks = {
  services: [
    { href: "/services/private-dining", label: "Private Dining" },
    { href: "/services/wedding-catering", label: "Wedding Catering" },
    { href: "/services/corporate-events", label: "Corporate Events" },
    { href: "/services/meal-prep", label: "Meal Prep" },
    { href: "/services/cocktail-hour", label: "Cocktail & Hors d'oeuvres" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Our Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="Savory Seasons" className="h-8 mb-4 brightness-0 invert" />
            <p className="text-sm text-secondary-foreground/70 leading-relaxed mb-4">
              Premium catering and private chef services in Portland. Crafting unforgettable
              culinary experiences since 2014.
            </p>
            <div className="flex gap-3">
              {[
                { icon: faInstagram, href: "#" },
                { icon: faFacebook, href: "#" },
                { icon: faPinterest, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="flex size-9 items-center justify-center rounded-full bg-secondary-foreground/10 text-secondary-foreground/70 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <FontAwesomeIcon icon={social.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-sm text-secondary-foreground/70">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faLocationDot} className="size-4 mt-0.5 flex-shrink-0" />
                <span>123 Culinary Lane, Portland, OR 97201</span>
              </div>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faPhone} className="size-4 flex-shrink-0" />
                <a href="tel:+155****4567" className="hover:text-white transition-colors">(555) 123-4567</a>
              </div>
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="size-4 flex-shrink-0" />
                <a href="mailto:hello@savoryseasons.com" className="hover:text-white transition-colors">hello@savoryseasons.com</a>
              </div>
            </div>
            <div className="mt-6">
              <Link href="/contact" className="inline-flex">
                <Button size="sm" variant="outline" className="border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
                  Get a Quote
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2 size-3" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} Savory Seasons Catering. All rights reserved.
          </p>
          <p className="text-xs text-secondary-foreground/50">
            Crafted with passion, served with pride.
          </p>
        </div>
      </div>
    </footer>
  );
}
