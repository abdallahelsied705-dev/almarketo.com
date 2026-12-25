import Link from "next/link";
import { nav, site } from "@/lib/site";
export default function Footer() {
  return (
    <footer>
      <div className="footer"><div className="page-width footer-grid">
        <div><h2>About Us</h2><p>At <strong>Almarketo</strong>, we are passionate about helping businesses build a stronger digital presence through creative marketing strategies and impactful branding. Our goal is to connect brands with their audience, increase engagement, and support sustainable business growth with innovative, results-driven solutions.</p></div>
        <div><h3>Quick Links</h3><ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div>
        <div><h3>Contact Us</h3><ul><li><a href={"mailto:" + site.email}>{site.email}</a></li>
          {Object.entries(site.social).map(([k, v]) => <li key={k}><a href={v} target="_blank" rel="noopener noreferrer" style={{ textTransform: "capitalize" }}>{k}</a></li>)}</ul></div>
      </div></div>
      <div className="footer-util"><div className="page-width">© {new Date().getFullYear()} {site.name}. All rights reserved.</div></div>
    </footer>
  );
}
