import Link from "next/link";
import HeroSlider from "./HeroSlider";
export default function Hero() {
  return (
    <section className="almarketo-hero">
      <div className="almarketo-container">
        <div className="almarketo-content">
          <div className="almarketo-badge"><span>⚡</span> Ultimate Digital Agency &amp; Storefront</div>
          <h1 className="almarketo-title">Scale Your Social Media &amp; <span>Digital Assets</span></h1>
          <p className="almarketo-desc">High-end marketing services, automated generation packs, and plug-and-play digital solutions engineered to skyrocket your brand presence instantly.</p>
          <div className="almarketo-actions">
            <Link href="/products" className="almarketo-btn almarketo-btn-primary">Explore Services
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg></Link>
            <Link href="/about" className="almarketo-btn almarketo-btn-secondary">Explore More</Link>
          </div>
          <div className="almarketo-features">
            <div className="almarketo-feature-box"><strong>100%</strong><span>Instant Download</span></div>
            <div className="almarketo-feature-box"><strong>24/7</strong><span>Automated Access</span></div>
          </div>
        </div>
        <div className="almarketo-visual"><HeroSlider /></div>
      </div>
    </section>
  );
}
