import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { FileText, Download, Plus } from "lucide-react";
import styles from "./partner-resources.module.css";

const files=[
 {lang:"en",name:"English",file:"THEBUMBS_Partnership_2027_EN_Updated.pdf"},
 {lang:"ro",name:"Română",file:"THEBUMBS_Partnership_2027_RO_Updated.pdf"},
] as const;
const available=files.filter(item=>existsSync(join(process.cwd(),"public","downloads",item.file)));
export function PartnerPresentation({locale="en"}:{locale?:"en"|"ro"}){
 const ro=locale==="ro";
 // Never render broken download links if the approved binary assets are not present.
 if(!available.length)return null;
 return <section className="partner-vision" aria-labelledby="partner-presentation-title">
  <span className="eyebrow">{ro?"ÎMPĂRTĂȘEȘTE VIZIUNEA":"SHARE THE VISION"}</span>
  <h2 id="partner-presentation-title">{ro?"Unele călătorii sunt menite să fie împărtășite.":"Some journeys are meant to be shared."}</h2>
  <p>{ro?"Am pregătit o prezentare despre viziunea noastră, misiunile care urmează și nevoile financiare. O poți trimite bisericii tale, prietenilor sau oricui are pe inimă răspândirea Evangheliei.":"Discover our vision, upcoming missions and financial needs in one presentation. Feel free to share it with your church, friends or anyone who shares a heart for the Gospel."}</p>
  <div className={styles.downloads}>
   <div className={styles.fileHeading}><FileText aria-hidden="true" size={30}/><div><h3>{ro?"Prezentarea parteneriatului":"Partnership presentation"}</h3><span>{ro?"PDF · 5 pagini":"PDF · 5 pages"}</span></div></div>
   <div className={styles.actions}>{[...available].sort((a,b)=>a.lang===locale?-1:b.lang===locale?1:0).map(item=><a key={item.lang} className={styles.download} href={"/downloads/"+item.file} download hrefLang={item.lang} aria-label={(ro?"Descarcă prezentarea în ":"Download presentation in ")+item.name}><Download size={17} aria-hidden="true"/>{item.name}</a>)}</div>
  </div>
 </section>;
}
const questions={
 en:[
 {q:"Who are you, and what is your vision?",a:"We are Matei and Larisa Bumb, a married couple from Romania. Our desire is to preach the Gospel, reveal the Father's love and make disciples of Jesus wherever God leads us."},
 {q:"What do you mean by partnership?",a:"We believe those who go and those who help them go share in the work of the Gospel. Partnership is not simply a financial transaction: it is an invitation to carry the same mission through prayer, giving and practical support.",href:"/journal/why-partners-not-donors",link:"Why Partners, Not Donors?"},
 {q:"Who do you serve alongside?",a:"We have served alongside Christ for all Nations ministry teams in Thailand, Nations Church in Orlando and Teen Challenge in Germany. We value working with local churches and ministry teams so that people who respond to the Gospel can continue growing in faith.",href:"/journal",link:"Read our ministry stories"},
 {q:"What is the Evangelism Bootcamp?",a:"Christ for all Nations' Evangelism Bootcamp is intensive training designed to equip evangelists for personal and mass evangelism around the world. The upcoming Tanzania mission is a practical part of our training, not its only purpose.",href:"https://content.cfan.org/bootcamp/",link:"Official Bootcamp website"},
 {q:"What are your plans after Bootcamp?",a:"We have many open doors and opportunities for ministry in Asia. We are praying to discern where God wants us to serve next. Destinations and dates are not yet confirmed."},
 {q:"What does financial support cover?",a:"Gifts help cover ministry training, outreach and travel, accommodation, transportation, equipment and essential living expenses for both of us. Our estimated Orlando and Tanzania budget for January–May 2027 is $27,400; future Asia missions are not included."},
 {q:"Why is your monthly partnership goal $6,000?",a:"We are seeking a stable monthly foundation to help us cover the practical costs of training, travel and ministry. The goal is a planning target, not a statement of money already received."},
 {q:"Can I give a one-time gift or choose a different amount?",a:"Absolutely. The suggested monthly amounts are simply options. You can choose a different amount, give once or give when you are able. There is no minimum partnership requirement."},
 {q:"Are monthly gifts charged automatically?",a:"No. Our website does not currently support automatic recurring donations. If you choose monthly partnership, please make your gift manually each month through your preferred payment method. You can change or stop your giving at any time."},
 {q:"Do I need to complete the partnership form?",a:"No. You can give directly through the listed payment methods without completing the optional form. Submitting a partnership intention does not charge you or confirm that a payment has been received."},
 {q:"Which payment methods are available?",a:"You can give through PayPal, Wise, Revolut, Cash App or bank transfer. Bank accounts are available in EUR, RON and USD. Please check the account details and currency before sending a gift.",href:"#giving",link:"See ways to give"},
 {q:"Can I receive a receipt or claim a tax deduction?",a:"Please contact us before giving if you need a specific receipt or tax treatment. We do not currently promise tax-deductible status or an official charitable donation receipt through this website.",href:"/contact",link:"Ask us directly"},
 {q:"How will I know what is happening in the ministry?",a:"We share testimonies and updates in our Journal, newsletter and WhatsApp channel. We want you to stay connected with what God is doing, whether or not you give financially.",href:"/journal",link:"Explore the Journal"},
 {q:"Can I partner through prayer without giving financially?",a:"Yes. Prayer is an essential part of this mission. We invite you to pray for boldness, discernment, open doors, the people we meet and lasting fruit. You can follow our updates and pray with us as the journey unfolds."},
 {q:"Can our church or business get involved?",a:"Yes. We would love to have a conversation about the vision, share the partnership presentation and explore how we might serve together. You can also help by introducing us to others who share a heart for the Gospel.",href:"/contact",link:"Arrange a conversation"},
 ],
 ro:[
 {q:"Cine sunteți și care este viziunea voastră?",a:"Suntem Matei și Larisa Bumb, un cuplu din România. Dorința noastră este să vestim Evanghelia, să le arătăm oamenilor dragostea Tatălui și să facem ucenici ai lui Isus oriunde ne conduce Dumnezeu."},
 {q:"Ce înțelegeți prin parteneriat?",a:"Credem că atât cei care merg, cât și cei care îi ajută să meargă iau parte la lucrarea Evangheliei. Parteneriatul înseamnă mai mult decât sprijin financiar: este o invitație la aceeași misiune prin rugăciune, dărnicie și ajutor practic.",href:"/ro/journal/why-partners-not-donors",link:"De ce parteneri, nu susținători?"},
 {q:"Alături de cine slujiți?",a:"Am slujit alături de echipele Christ for all Nations în Thailanda, Nations Church în Orlando și Teen Challenge în Germania. Prețuim colaborarea cu bisericile locale și echipele de misiune, pentru ca oamenii care răspund Evangheliei să poată continua să crească în credință.",href:"/ro/journal",link:"Citește mărturiile noastre"},
 {q:"Ce este Evangelism Bootcamp?",a:"Evangelism Bootcamp, programul intensiv de pregătire al Christ for all Nations, echipează evangheliști pentru evanghelizare personală și de masă în întreaga lume. Misiunea din Tanzania face parte din pregătirea practică, dar nu este singurul scop al programului.",href:"https://content.cfan.org/bootcamp/",link:"Site-ul oficial Bootcamp"},
 {q:"Ce urmează după Bootcamp?",a:"Avem multe uși deschise și oportunități de slujire în Asia. Ne rugăm să înțelegem unde dorește Dumnezeu să slujim în continuare. Destinațiile și datele nu sunt încă stabilite."},
 {q:"Ce acoperă sprijinul financiar?",a:"Darurile ne ajută să acoperim pregătirea pentru slujire, călătoriile misionare, cazarea, transportul, echipamentele și cheltuielile esențiale de trai pentru amândoi. Bugetul estimativ pentru Orlando și Tanzania, ianuarie–mai 2027, este de 27.400 USD; misiunile viitoare din Asia nu sunt incluse."},
 {q:"De ce este obiectivul lunar de 6.000 USD?",a:"Ne dorim o bază financiară stabilă, lunară, pentru cheltuielile de pregătire, călătorie și slujire. Această sumă reprezintă un obiectiv de planificare, nu bani deja primiți."},
 {q:"Pot dărui o singură dată sau o altă sumă?",a:"Desigur. Sumele lunare sugerate sunt doar opțiuni. Poți alege o altă sumă, poți dărui o singură dată sau atunci când ai posibilitatea. Nu există o sumă minimă obligatorie."},
 {q:"Donațiile lunare sunt automate?",a:"Nu. Momentan, site-ul nostru nu permite donații recurente automate. Dacă alegi parteneriatul lunar, te rugăm să dăruiești manual în fiecare lună, prin metoda preferată. Poți schimba sau opri dărnicia oricând."},
 {q:"Trebuie să completez formularul de parteneriat?",a:"Nu. Poți dărui direct prin metodele afișate, fără să completezi formularul opțional. Trimiterea formularului nu inițiază o plată și nu confirmă primirea banilor."},
 {q:"Ce modalități de plată sunt disponibile?",a:"Poți dărui prin PayPal, Wise, Revolut, Cash App sau transfer bancar. Conturile bancare sunt disponibile în EUR, RON și USD. Verifică moneda și datele contului înainte de transfer.",href:"#giving",link:"Vezi modalitățile de a dărui"},
 {q:"Pot primi o chitanță sau beneficia de o deducere fiscală?",a:"Te rugăm să ne contactezi înainte de a dărui dacă ai nevoie de un anumit document sau de un tratament fiscal specific. Momentan nu promitem deductibilitate fiscală sau emiterea unei chitanțe oficiale pentru donații prin acest site.",href:"/ro/contact",link:"Întreabă-ne direct"},
 {q:"Cum pot afla ce se întâmplă în misiune?",a:"Împărtășim mărturii și vești în jurnal, prin newsletter și pe canalul de WhatsApp. Ne dorim să rămâi aproape de ceea ce face Dumnezeu, indiferent dacă alegi sau nu să ne susții financiar.",href:"/ro/journal",link:"Explorează jurnalul"},
 {q:"Pot fi partener în rugăciune fără să dăruiesc financiar?",a:"Da. Rugăciunea este o parte esențială a acestei misiuni. Te invităm să te rogi pentru îndrăzneală, călăuzire, uși deschise, oamenii pe care îi întâlnim și roade care să rămână. Poți urmări veștile noastre și te poți ruga alături de noi."},
 {q:"Cum se poate implica biserica sau firma noastră?",a:"Ne-am bucura să discutăm despre viziune, să vă prezentăm parteneriatul și să vedem cum am putea sluji împreună. Ne puteți ajuta și punându-ne în legătură cu oameni care au pe inimă răspândirea Evangheliei.",href:"/ro/contact",link:"Hai să vorbim"},
 ],
} as const;
export function PartnerFAQ({locale="en"}:{locale?:"en"|"ro"}){
 const ro=locale==="ro";
 return <section className="partner-vision" id="faq" aria-labelledby="partner-faq-title">
  <span className="eyebrow">FAQ</span><h2 id="partner-faq-title">{ro?"Întrebări frecvente.":"Frequently asked questions."}</h2>
  <p>{ro?"Vrem să știi ce înseamnă să mergem împreună. Dacă mai ai întrebări, ne-am bucura să vorbim personal.":"We want you to know what it means to walk together. If you have other questions, we would love to talk personally."}</p>
  <div className={styles.faq}>{questions[locale].map(item=><details key={item.q}><summary>{item.q}<Plus size={20} aria-hidden="true"/></summary><div className={styles.answer}><p>{item.a}</p>{"href" in item&&(item.href.startsWith("https:")?<a href={item.href} target="_blank" rel="noopener noreferrer">{item.link}</a>:<Link href={item.href}>{item.link}</Link>)}</div></details>)}</div>
  <Link href={ro?"/ro/contact":"/contact"} className="blog-card-read">{ro?"Mai ai întrebări? Scrie-ne.":"Still have questions? Get in touch."}</Link>
 </section>;
}
