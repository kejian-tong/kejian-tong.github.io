"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import clsx from "clsx";
import { personalData } from "@/content/personal";
import { homeSectionIds, homeSections } from "@/content/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const activeHref = active ? `/#${active}` : "";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!isHomePage) {
      setActive("");
      return;
    }

    let frame = 0;
    const updateActive = () => {
      const sections = homeSectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      let current = "";
      let closestTop = -Infinity;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= 120 && top > closestTop) {
          current = section.id;
          closestTop = top;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.id ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isHomePage]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-navigation/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="whitespace-nowrap text-lg font-semibold tracking-tight text-ink sm:text-xl"
          onClick={() => setOpen(false)}
        >
          {personalData.name}
        </Link>

        <div className="hidden items-center gap-4 lg:gap-8 md:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-3 text-sm font-medium text-ink/70 lg:gap-6">
            {homeSections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === activeHref ? "location" : undefined}
                className={clsx(
                  "transition hover:text-ink",
                  item.href === activeHref && "text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 text-ink md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="max-h-[calc(100dvh-80px)] overflow-y-auto md:hidden"
      >
        <div className="mx-4 mb-4 rounded-2xl border border-line/10 bg-panel/90 px-4 py-5 text-ink/80 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4 text-base">
            {homeSections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === activeHref ? "location" : undefined}
                className={clsx(
                  "rounded-xl px-3 py-2 transition hover:bg-ink/10 hover:text-ink",
                  item.href === activeHref && "bg-ink/10 text-ink",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex items-center justify-end">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
