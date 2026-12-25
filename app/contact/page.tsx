import { site } from "@/lib/site";
export const metadata = { title: "Contact" };
export default function Contact() {
  return <div className="page-width"><div className="prose"><h1>Contact us</h1><p>Questions or custom projects? Email <a href={"mailto:" + site.email}>{site.email}</a> and we will reply quickly.</p></div></div>;
}
