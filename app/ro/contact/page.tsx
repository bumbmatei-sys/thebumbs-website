import { ContactSocials } from "@/components/contact-socials";
import { ContactForm } from "@/components/contact-form";
export const metadata={title:"Contact",description:"Contactează-ne pentru întrebări, invitații la slujire sau parteneriate.",alternates:{canonical:"/ro/contact",languages:{en:"/contact",ro:"/ro/contact"}}};
export default function ContactRo(){return <main lang="ro"><section className="hero contact-hero"><h1>Contactează-ne</h1><p className="lead">Ai o întrebare, o invitație la slujire sau dorești să devii partener?<br/>Ne-am bucura să ne scrii!</p></section><section className="section contact-section"><div className="contact-grid"><div><h2>Scrie-ne</h2><ContactSocials locale="ro"/></div><ContactForm locale="ro"/></div></section></main>}
