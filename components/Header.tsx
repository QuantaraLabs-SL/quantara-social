"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { StartProjectButton } from "@/components/StartProjectButton";

const links = [
  { href: "/work", id: "work", label: "Work" },
  { href: "/services", id: "services", label: "Services" },
  { href: "/about", id: "about", label: "About" },
  { href: "/contact", id: "contact", label: "Contact" },
];

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  history.pushState(null, "", `#${id}`);
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    function scrollFromHash() {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
    scrollFromHash();
    window.addEventListener("hashchange", scrollFromHash);
    window.addEventListener("popstate", scrollFromHash);
    return () => {
      window.removeEventListener("hashchange", scrollFromHash);
      window.removeEventListener("popstate", scrollFromHash);
    };
  }, [onHome]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!toggleRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header>
      <Link className="brand" href="/">
        <img src="/assets/q.webp" alt="" />
        Quantara<span>Social</span>
      </Link>
      <nav id="nav" className={open ? "open" : undefined}>
        {links.map((link) =>
          onHome ? (
            <a
              key={link.label}
              href={`#${link.id}`}
              onClick={(event) => {
                event.preventDefault();
                setOpen(false);
                scrollToSection(link.id);
              }}
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ),
        )}
      </nav>
      <StartProjectButton className="pill">Let’s talk</StartProjectButton>
      <button
        ref={toggleRef}
        id="toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-controls="nav"
        aria-expanded={open}
        onClick={(event) => {
          event.stopPropagation();
          setOpen((value) => !value);
        }}
      >
        <i></i>
        <i></i>
      </button>
    </header>
  );
}
