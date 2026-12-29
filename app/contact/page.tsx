import { ContactSocials } from "@/components/contact-socials";
import { ContactForm } from "@/components/contact-form";
export const metadata={title:"Contact",alternates:{canonical:"/contact",languages:{en:"/contact",ro:"/ro/contact"}}};
export default function Contact(){return <main><section className="hero contact-hero"><h1>Contact us</h1><p className="lead">Have a question, a ministry invitation, or a desire to partner with us?<br/>We would love to hear from you.</p></section><section className="section contact-section"><div className="contact-grid"><div><h2>Write to us</h2><ContactSocials locale="en"/></div><ContactForm/></div></section></main>}
