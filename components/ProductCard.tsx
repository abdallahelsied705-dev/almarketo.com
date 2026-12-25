import Link from "next/link";
import type { Product } from "@/lib/products";
export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={"/products/" + p.handle} className="product-card">
      <div className="img">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.image} alt={p.title} loading="lazy" /></div>
      <div className="meta"><span>{p.title}</span><strong>${p.price.toFixed(2)}</strong></div>
    </Link>
  );
}
