"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { navItems } from "@/data/site-content";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[];

    const home = document.querySelector("#home");
    if (home) {
      targets.unshift(home as HTMLElement);
    }

    if (!targets.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.4, 0.6] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        isScrolled
          ? "glass-nav border-b border-emerald-100/80 bg-white/88 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="flex items-center gap-3"
          aria-label="Go to top"
        >
          <Image
            src="/images/gallery/logo1.jpeg"
            alt="Aranya Gurukulam logo"
            width={44}
            height={44}
            className="rounded-full border border-white/25 object-cover shadow-sm"
          />
          <span className={`text-lg font-bold tracking-tight ${isScrolled ? "text-forest-900" : "text-white"}`}>
            Aranya Gurukulam
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 ${
                activeHash === item.href
                  ? isScrolled
                    ? "text-leaf-600"
                    : "text-emerald-100"
                  : isScrolled
                    ? "text-slate-700 hover:text-leaf-600"
                    : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#donate"
            className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2"
          >
            Donate Now
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`inline-flex size-10 items-center justify-center rounded-full border md:hidden ${
            isScrolled
              ? "border-emerald-100 bg-white text-slate-700"
              : "border-white/35 bg-white/10 text-white"
          }`}
        >
          {isOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </nav>

      {isOpen ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-slate-200 bg-white md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#donate"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-accent-500 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Donate Now
            </Link>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
