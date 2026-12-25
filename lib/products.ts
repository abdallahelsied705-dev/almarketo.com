// Product data was NOT in the Shopify theme export. Replace with the real catalogue
// (or wire to Shopify Storefront API / a CMS later).
const CDN = "https://cdn.shopify.com/s/files/1/0829/3810/2018/files/";
export type Product = { handle: string; title: string; price: number; image: string; description: string };
export const products: Product[] = [
  { handle: "social-media-growth-kit", title: "Social Media Growth & Marketing Kit", price: 29, image: CDN + "1067.jpg?v=1784564735", description: "Automated multi-platform content frameworks and engagement systems for organic reach." },
  { handle: "premium-digital-assets", title: "Premium Digital Products & Assets", price: 39, image: CDN + "5939808_3056705.jpg?v=1784564736", description: "Plug-and-play digital assets and templates, delivered instantly." },
  { handle: "automation-strategy-tools", title: "Automated Content & Strategy Tools", price: 49, image: CDN + "126326.jpg?v=1784564735", description: "Content and strategy automation toolkit for fast-moving brands." },
  { handle: "brand-identity-pack", title: "Brand Identity & Visual Assets Pack", price: 59, image: CDN + "1067.jpg?v=1784564735", description: "Vector logos, typography pairings and a complete brand style guide." },
];
