import Link from "next/link";
import type { Metadata } from "next";
import { PartnerStoryCards } from "@/components/partner-story-cards";
import layout from "@/components/partner-layout.module.css";
import { GivingMethods } from "@/components/giving-methods";
import { PartnerBudget } from "@/components/partner-budget";
import { MonthlyPartnership } from "@/components/monthly-partnership";
import { PartnershipTrigger } from "@/components/partnership-dialog";
import { PartnerPresentation, PartnerFAQ } from "@/components/partner-resources";
import { EvangelismBootcampLink } from "@/components/evangelism-bootcamp-link";

export const metadata: Metadata = {title:"Partner With Us",description:"Discover our upcoming ministry plans, how we serve, and how to join us in prayer and giving as we share the Gospel and make disciples.",alternates:{canonical:"/partner",languages:{en:"/partner",ro:"/ro/partner"}}};

export default function Partner(){
  return <main className="partner-page">
    <section className="partner-hero">
      <span className="eyebrow">PARTNER WITH US · THE GREAT COMMISSION</span>
      <h1><span className="partner-headline-first">We're not looking for donors,</span><br/><em>but for partners.</em></h1>
      <p className="partner-hero-lead">Different roles. One mission. A shared reward.</p>
      <p className="partner-hero-body">We believe the Great Commission was never meant to be carried alone. Our desire is to go wherever God leads us, preach the Gospel, reveal the Father's love and make disciples of Jesus. We invite you to share in that mission through prayer, generosity and practical support. <Link style={{textDecoration:"underline",textUnderlineOffset:".18em"}} href="/journal/why-partners-not-donors">Why Partners, Not Donors?</Link></p>
      <PartnershipTrigger className="button partner-hero-action">Give</PartnershipTrigger>
    </section>
    <section className="partner-vision" aria-labelledby="partner-journey-title">
      <span className="eyebrow">WHERE WE'RE GOING</span>
      <h2 id="partner-journey-title">The next chapter.</h2>
      <p>As we prepare for the next season of ministry, here is where we are headed. We hold our plans with open hands, trusting the Lord to guide us.</p>
      <ol className={layout.timeline}>
        <li><span className="eyebrow">JANUARY – APRIL 2027</span><h3>Orlando, USA</h3><p>We plan to attend the Christ for all Nations <EvangelismBootcampLink />, beginning January 26. This intensive training equips evangelists for personal and mass evangelism around the world.</p></li>
        <li><span className="eyebrow">APRIL – MAY 2027 · PLANNED</span><h3>Tanzania</h3><p>We plan to serve on an evangelistic mission, sharing the Gospel and working alongside ministry teams and local churches. After the mission, we expect to return to Orlando to complete <EvangelismBootcampLink label="Bootcamp" /> in May.</p></li>
        <li><span className="eyebrow">BEYOND BOOTCAMP · IN PRAYER</span><h3>Asia and beyond</h3><p>Many doors for ministry are open in Asia. We are praying to discern where God wants us to serve next. Destinations and dates are not yet confirmed.</p></li>
      </ol>
    </section>
    <section className="partner-vision" aria-labelledby="partner-heart-title">
      <span className="eyebrow">WHAT WE DO</span>
      <h2 id="partner-heart-title">More than a moment.</h2>
      <p>We want to see people not only respond to the Gospel, but grow in their relationship with Jesus and learn to follow Him in everyday life.</p>
      <div className={layout.openSteps}>
        <article><span className="eyebrow">01 / EVANGELISM</span><h3>Preach the Gospel.</h3><p>Through evangelistic gatherings, street evangelism and personal conversations, we want people to hear about Jesus, wherever God leads us.</p></article>
        <article><span className="eyebrow">02 / DISCIPLESHIP</span><h3>Walk with people.</h3><p>We desire to help new believers grow in faith, understand their identity in Christ, read Scripture, pray and follow Jesus in everyday life.</p></article>
        <article><span className="eyebrow">03 / FOLLOW-UP</span><h3>Serve with local churches.</h3><p>We value working alongside local believers and churches so that those who respond to the Gospel have opportunities for ongoing encouragement, teaching and community.</p></article>
      </div>
      <p><strong>Accepting Jesus is not the finish line. It is the starting line.</strong></p>
    </section>
    <section className="partner-vision" aria-labelledby="partner-expenses-title">
      <span className="eyebrow">FINANCIAL PARTNERSHIP</span>
      <h2 id="partner-expenses-title">What your generosity helps make possible.</h2>
      <p>Financial partnership helps us cover the practical costs of preparing for ministry, traveling and serving. These are the kinds of expenses that may be supported:</p>
      <div className={layout.ledger}>
        <article><div><span className="eyebrow">01 / PREPARATION</span><h3>Ministry training.</h3></div><div><p>Training fees, learning materials and preparation for evangelistic missions.</p></div></article>
        <article><div><span className="eyebrow">02 / TRAVEL &amp; OUTREACH</span><h3>Getting there and serving.</h3></div><div><p>Flights, local transportation, mission-related travel costs, outreach resources and discipleship materials where needed.</p></div></article>
        <article><div><span className="eyebrow">03 / DAILY NEEDS</span><h3>Life along the way.</h3></div><div><p>Accommodation, meals, insurance and other essential living expenses during training and ministry travel.</p></div></article>
      </div>
      <PartnerBudget locale="en"/>
      <MonthlyPartnership locale="en"/>
    </section>
    <section className={`partner-vision ${layout.stories}`} aria-labelledby="partner-stories-title">
      <div>
        <span className="eyebrow">STORIES FROM THE ROAD</span>
        <h2 id="partner-stories-title">What we have witnessed.</h2>
        <p>We want to share more than plans. Our journal is a place to share what we have experienced, what we are learning and how we have seen God at work.</p>
      </div>
      <PartnerStoryCards locale="en" stories={[
        { slug: "when-jesus-is-worth-everything", eyebrow: "THAILAND · 2025", title: "When Jesus is worth everything.", description: "Our experience serving alongside evangelistic teams in Chiang Rai, where people responded to the Gospel and local churches prepared for follow-up.", action: "Read the story" },
        { slug: "beyond-the-past-redeemed-by-love", eyebrow: "GERMANY · 2026", title: "Redeemed by love.", description: "During six months in Germany, we served through preaching, evangelism and personal discipleship, including at Teen Challenge.", action: "Read the story" },
        { eyebrow: "OUR JOURNAL", title: "A little from the road.", description: "Reflections, testimonies and updates from the places where we have had the privilege to serve.", action: "Explore the journal" },
      ]} />
    </section>
    <section className="partner-vision" aria-labelledby="partner-vision-title">
      <span className="eyebrow">THREE WAYS TO PARTNER</span>
      <h2 id="partner-vision-title">Let's carry the Gospel together.</h2>
      <div className={layout.openSteps}>
        <article><span className="eyebrow">01 / PRAYER</span><h3>Pray with us.</h3><p>We believe prayer is an essential part of this mission. We invite you to pray alongside us for the guidance of the Holy Spirit, boldness in preaching the Gospel, the hearts of the people we meet and disciples who follow Jesus for a lifetime. We look forward to sharing more about prayer partnership as the journey unfolds.</p></article>
        <article><span className="eyebrow">02 / GIVING</span><h3>Help us go.</h3><p>If you would like to support the work financially, you can give once or regularly, according to what you are able and willing to give.</p><PartnershipTrigger className="blog-card-read">Give</PartnershipTrigger></article>
        <article><span className="eyebrow">03 / PRACTICAL SUPPORT</span><h3>Share the vision.</h3><p>Connect us with churches or others who share this vision, or get in touch if you would like to explore serving together.</p><Link className="blog-card-read" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link></article>
      </div>
    </section>
    <section className="partner-giving" id="giving" aria-labelledby="partner-giving-title">
      <span className="eyebrow" id="partner-giving-title">WAYS TO GIVE</span>
      <p>You can give directly through any of the methods below without completing the partnership form.</p><GivingMethods/>
    </section>
    <section className="partner-vision" aria-labelledby="partner-connected-title">
      <span className="eyebrow">STAY CONNECTED</span>
      <h2 id="partner-connected-title">Let's keep walking together.</h2>
      <p>Whether or not you give financially, we would love for you to stay connected. Here are the ways we share ministry updates, testimonies and prayer requests as the journey unfolds.</p>
      <div className={layout.connections}>
        <article><div><span className="eyebrow">01 / NEWSLETTER</span><h3>Letters from us.</h3></div><div><p>Sign up to receive our ministry news and updates by email.</p><Link className="blog-card-read" href="/#stay-connected">Join the newsletter <span aria-hidden="true">↗</span></Link></div></article>
        <article><div><span className="eyebrow">02 / WHATSAPP</span><h3>Follow the journey.</h3></div><div><p>Join our WhatsApp channel for news from the road and prayer requests.</p><a className="blog-card-read" href="https://whatsapp.com/channel/0029Vb6jl7GEAKW7CeyUOx01" target="_blank" rel="noopener noreferrer">Join our channel <span aria-hidden="true">↗</span></a></div></article>
        <article><div><span className="eyebrow">03 / PERSONAL CONTACT</span><h3>Let's talk.</h3></div><div><p>We would love to hear from you, answer questions about our plans and pray together.</p><Link className="blog-card-read" href="/contact">Contact us <span aria-hidden="true">↗</span></Link></div></article>
      </div>
    </section>
    <PartnerPresentation locale="en"/>
    <PartnerFAQ locale="en"/>
    <section className="partner-closing">
      <span className="eyebrow">TOGETHER, FOR HIS GLORY</span>
      <h2>Because Jesus is worthy, and people need to know Him.</h2>
      <p>Different roles. One mission. A shared reward.</p>
      <Link href="/contact" className="button">Get in touch <span aria-hidden="true">↗</span></Link>
    </section>
  </main>;
}
