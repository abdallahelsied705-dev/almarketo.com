import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
export function generateStaticParams() { return products.map((p) => ({ handle: p.handle })); }
export default async function Product({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const p = products.find((x) => x.handle === handle);
  if (!p) notFound();
  return (
    <div className="page-width" style={{ padding: "48px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt={p.title} style={{ width: "100%", borderRadius: 10 }} />
      <div><h1 style={{ fontSize: 48 }}>{p.title}</h1><p style={{ fontSize: 24 }}>${p.price.toFixed(2)}</p><p>{p.description}</p>
        <a className="btn" href={`mailto:${site.email}?subject=Order: ${encodeURIComponent(p.title)}`}>Order now</a></div>
    </div>
  );
}
