import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
export const metadata = { title: "Shop" };
export default function Shop() {
  return <div className="page-width product-section"><h1>All products</h1><div className="product-grid">{products.map((p) => <ProductCard key={p.handle} p={p} />)}</div></div>;
}
