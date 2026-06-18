import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <img src="/logo.svg" alt="Savory Moments" className="h-8 w-auto mb-3 invert opacity-90" />
            <p className="text-sm text-slate-400 leading-relaxed">
              Exceptional private dining, meal prep, and event catering crafted with seasonal ingredients and culinary passion.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[{ href: "/services", label: "Services" }, { href: "/about", label: "About Us" }, { href: "/projects", label: "Gallery" }, { href: "/pricing", label: "Pricing" }, { href: "/contact", label: "Contact" }].map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Services</h3>
            <ul className="space-y-2 text-sm">
              {["Private Dining", "Meal Prep", "Event Catering", "Personal Chef", "Holiday Meals"].map((s) => (
                <li key={s}><Link href="/services" className="hover:text-white transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>📍 Serving Metro Area</li>
              <li>📞 (555) 234-5678</li>
              <li>✉️ hello@savorymoments.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Savory Moments Catering. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
