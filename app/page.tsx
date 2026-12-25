import Link from "next/link";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Why from "@/components/Why";
import Faq from "@/components/Faq";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <section className="product-section"><div className="page-width"><div className="product-grid">
        {products.slice(0, 8).map((p) => <ProductCard key={p.handle} p={p} />)}
      </div></div></section>
      <Why />
      <section className="mwc"><div className="page-width">
        <div className="media" style={{ backgroundImage: "url(https://cdn.shopify.com/s/files/1/0829/3810/2018/files/123505.jpg)" }} />
        <div className="content">
          <h3>Results That Matter</h3>
          <p style={{ maxWidth: 420 }}>We deliver measurable strategies that help businesses grow faster and reach the right audience.</p>
          <Link href="/products" className="btn btn-dark">Shop Now</Link>
        </div>
      </div></section>
      <Faq />
    </>
  );
}
