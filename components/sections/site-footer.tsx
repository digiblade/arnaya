import Link from "next/link";
import Image from "next/image";

import { navItems, orgProfile, socialLinks } from "@/data/site-content";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YoutubeIcon,
} from "@/components/ui/icons";

const iconMap = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
  LinkedIn: LinkedInIcon,
};

export function SiteFooter() {
  return (
    <footer className="forest-texture border-t border-emerald-900/40 bg-[#092c22] py-14 text-emerald-100/90">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <Image
            src="/images/gallery/logo2.jpeg"
            alt="Aranya Gurukulam Foundation logo"
            width={72}
            height={72}
            className="mb-4 rounded-full border border-emerald-700/60 object-cover"
          />
          <h3 className="text-xl font-semibold text-white">Aranya Gurukulam Foundation</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-100/75">
            Advancing equitable education, health, and community resilience through transparent and accountable NGO programs.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-emerald-100/60">
            CIN: {orgProfile.cin} · Incorporated: {orgProfile.incorporationDate}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-100/70">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-100/70">Follow Us</h4>
          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map((item) => {
              const Icon = iconMap[item.label as keyof typeof iconMap];
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-emerald-900 text-emerald-100/80 transition hover:border-emerald-300 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-emerald-100/60">
            © {new Date().getFullYear()} Aranya Gurukulam Foundation. All rights reserved.
            <br />
            Registered NGO. Transparent accounting, legal compliance, and impact documentation available on request.
          </p>
        </div>
      </div>
    </footer>
  );
}
