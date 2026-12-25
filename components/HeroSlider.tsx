"use client";
import { useEffect, useState } from "react";
const slides = [
  { src: "https://cdn.shopify.com/s/files/1/0829/3810/2018/files/1067.jpg?v=1784564735", alt: "Social Media Growth", label: "Social Media Growth & Marketing Kit" },
  { src: "https://cdn.shopify.com/s/files/1/0829/3810/2018/files/5939808_3056705.jpg?v=1784564736", alt: "Digital Products", label: "Premium Digital Products & Assets" },
  { src: "https://cdn.shopify.com/s/files/1/0829/3810/2018/files/126326.jpg?v=1784564735", alt: "Automation Tools", label: "Automated Content & Strategy Tools" },
];
export default function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4500); return () => clearInterval(t); }, []);
  return (
    <div className="almarketo-visual-box">
      {slides.map((s, n) => (
        <div key={s.src} className={"almarketo-slide-item" + (n === i ? " is-active" : "")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} />
          <div className="almarketo-floating-badge"><div className="almarketo-pulse-dot" /><p>{s.label}</p></div>
        </div>
      ))}
    </div>
  );
}
