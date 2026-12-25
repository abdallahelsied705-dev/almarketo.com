"use client";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="page-width">
        <Link href="/" className="logo">{site.name}</Link>
        <nav className={"nav" + (open ? " open" : "")} onClick={() => setOpen(false)}>
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <div className="header-actions">
          <a href={"mailto:" + site.email} aria-label="Email us">✉</a>
          <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
  );
}
