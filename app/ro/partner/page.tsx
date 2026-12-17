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

export const metadata: Metadata = {title:"Devino partener",description:"Află unde ne pregătim să mergem, cum slujim și cum ne poți fi alături în rugăciune și dărnicie.",alternates:{canonical:"/ro/partner",languages:{en:"/partner",ro:"/ro/partner"}}};

export default function Partner(){
  return <main className="partner-page" lang="ro">
    <section className="partner-hero">
      <span className="eyebrow">DEVINO PARTENER · MAREA TRIMITERE</span>
      <h1><span className="partner-headline-first">Nu căutăm susținători,</span><br/><em>ci parteneri.</em></h1>
      <p className="partner-hero-lead">Roluri diferite. Aceeași misiune. O răsplată comună.</p>
      <p className="partner-hero-body">Credem că Marea Trimitere este o misiune pe care o împlinim împreună. Oriunde ne conduce Dumnezeu, vrem să vestim Evanghelia, să le arătăm oamenilor dragostea Tatălui și să facem ucenici ai lui Isus. Te invităm să iei parte la această lucrare prin rugăciune, dărnicie și ajutor practic. <Link style={{textDecoration:"underline",textUnderlineOffset:".18em"}} href="/ro/journal/why-partners-not-donors" hrefLang="ro">De ce parteneri, nu susținători?</Link></p>
      <PartnershipTrigger className="button partner-hero-action">Dăruiește</PartnershipTrigger>
    </section>
    <section className="partner-vision" aria-labelledby="partner-journey-title">
      <span className="eyebrow">UNDE URMEAZĂ SĂ MERGEM</span>
      <h2 id="partner-journey-title">Următorul capitol.</h2>
      <p>Ne pregătim pentru o nouă etapă a slujirii noastre. Iată ce avem în plan, rămânând deschiși la călăuzirea Domnului.</p>
      <ol className={layout.timeline}>
        <li><span className="eyebrow">IANUARIE – APRILIE 2027</span><h3>Orlando, SUA</h3><p>Ne pregătim să participăm la <EvangelismBootcampLink />, programul intensiv de pregătire al Christ for all Nations, care începe pe 26 ianuarie și echipează evangheliști pentru evanghelizare personală și de masă în întreaga lume.</p></li>
        <li><span className="eyebrow">APRILIE – MAI 2027 · ÎN PLAN</span><h3>Tanzania</h3><p>Plănuim să mergem într-o misiune de evanghelizare, să vestim Evanghelia și să slujim alături de echipele de misiune și bisericile locale. După aceea, urmează să ne întoarcem în Orlando pentru a încheia programul <EvangelismBootcampLink label="Bootcamp" /> în luna mai.</p></li>
        <li><span className="eyebrow">DUPĂ BOOTCAMP · ÎN RUGĂCIUNE</span><h3>Asia și mai departe</h3><p>Avem multe uși deschise și oportunități de slujire în Asia. Ne rugăm să înțelegem unde dorește Dumnezeu să slujim în continuare. Destinațiile și datele nu sunt încă stabilite.</p></li>
      </ol>
    </section>
    <section className="partner-vision" aria-labelledby="partner-heart-title">
      <span className="eyebrow">CE FACEM</span>
      <h2 id="partner-heart-title">Mai mult decât un moment.</h2>
      <p>Ne dorim ca oamenii nu doar să răspundă la mesajul Evangheliei, ci să crească în relația lor cu Isus și să învețe să-L urmeze în viața de zi cu zi.</p>
      <div className={layout.openSteps}>
        <article><span className="eyebrow">01 / EVANGHELIZARE</span><h3>Vestim Evanghelia.</h3><p>Fie că slujim la evenimente de evanghelizare, vorbim cu oameni pe stradă sau avem conversații față în față, vrem ca oamenii să audă despre Isus oriunde ne conduce Dumnezeu.</p></article>
        <article><span className="eyebrow">02 / UCENICIE</span><h3>Mergem alături de oameni.</h3><p>Ne dorim să-i ajutăm pe cei care au venit la credință să crească în relația lor cu Dumnezeu, să-și înțeleagă identitatea în Hristos, să citească Scriptura, să se roage și să-L urmeze pe Isus zi de zi.</p></article>
        <article><span className="eyebrow">03 / CONTINUITATE</span><h3>Slujim alături de biserici.</h3><p>Ne bucurăm să slujim împreună cu credincioșii și bisericile locale, astfel încât cei care răspund la Evanghelie să poată primi încurajare și învățătură și să-și găsească locul într-o comunitate.</p></article>
      </div>
      <p><strong>A-L primi pe Isus nu înseamnă că ai ajuns la linia de sosire, ci că ai ajuns la linia de plecare.</strong></p>
    </section>
    <section className="partner-vision" aria-labelledby="partner-expenses-title">
      <span className="eyebrow">PARTENERIAT FINANCIAR</span>
      <h2 id="partner-expenses-title">Ce face posibilă dărnicia ta.</h2>
      <p>Sprijinul financiar ne ajută să acoperim cheltuielile legate de pregătirea pentru slujire, călătorii și misiune. Iată câteva dintre lucrurile pentru care poate fi folosit:</p>
      <div className={layout.ledger}>
        <article><div><span className="eyebrow">01 / PREGĂTIRE</span><h3>Pregătire pentru slujire.</h3></div><div><p>Taxe de școlarizare, materiale de studiu și pregătirea pentru misiunile de evanghelizare.</p></div></article>
        <article><div><span className="eyebrow">02 / CĂLĂTORII ȘI MISIUNE</span><h3>Drumul și slujirea.</h3></div><div><p>Bilete de avion, transport local, alte cheltuieli de călătorie legate de misiune, resurse de evanghelizare și materiale de ucenicie, acolo unde este nevoie.</p></div></article>
        <article><div><span className="eyebrow">03 / NEVOI DE ZI CU ZI</span><h3>Viața de zi cu zi.</h3></div><div><p>Cazare, mâncare, asigurări și alte cheltuieli de trai necesare în perioadele de pregătire și în călătoriile misionare.</p></div></article>
      </div>
      <PartnerBudget locale="ro"/>
      <MonthlyPartnership locale="ro"/>
    </section>
    <section className={`partner-vision ${layout.stories}`} aria-labelledby="partner-stories-title">
      <div>
        <span className="eyebrow">POVEȘTI ȘI MĂRTURII DE PE DRUM</span>
        <h2 id="partner-stories-title">Lucruri pe care le-am trăit.</h2>
        <p>Vrem să împărtășim cu tine mai mult decât planurile noastre. În jurnal povestim ce am trăit, ce am învățat și cum L-am văzut pe Dumnezeu lucrând.</p>
      </div>
      <PartnerStoryCards locale="ro" stories={[
        { slug: "when-jesus-is-worth-everything", eyebrow: "THAILANDA · 2025", title: "Când Isus merită totul.", description: "Experiența noastră alături de echipele de evanghelizare din Chiang Rai, unde oamenii au răspuns la mesajul Evangheliei, iar bisericile locale s-au pregătit să-i ajute să crească în credință.", action: "Citește povestea" },
        { slug: "beyond-the-past-redeemed-by-love", eyebrow: "GERMANIA · 2026", title: "Răscumpărați prin dragoste.", description: "În cele șase luni petrecute în Germania, am slujit prin predicare, evanghelizare și ucenicie personală, inclusiv la Teen Challenge.", action: "Citește povestea" },
        { eyebrow: "JURNALUL NOSTRU", title: "Câte ceva de pe drum.", description: "Reflecții, mărturii și vești din locurile în care am avut privilegiul să slujim.", action: "Explorează jurnalul" },
      ]} />
    </section>
    <section className="partner-vision" aria-labelledby="partner-vision-title">
      <span className="eyebrow">TREI MODURI DE A FI PARTENER</span>
      <h2 id="partner-vision-title">Să ducem Evanghelia împreună.</h2>
      <div className={layout.openSteps}>
        <article><span className="eyebrow">01 / RUGĂCIUNE</span><h3>Roagă-te alături de noi.</h3><p>Credem că rugăciunea este o parte esențială a misiunii. Te invităm să te rogi alături de noi pentru călăuzirea Duhului Sfânt, îndrăzneală în vestirea Evangheliei, inimile oamenilor pe care îi întâlnim și ucenici care să-L urmeze pe Isus toată viața. Vom împărtăși mai multe despre parteneriatul în rugăciune pe măsură ce mergem înainte.</p></article>
        <article><span className="eyebrow">02 / DĂRNICIE</span><h3>Ajută-ne să mergem.</h3><p>Dacă îți dorești să ne fii alături financiar, poți dărui o singură dată sau regulat, în măsura în care poți și îți dorești.</p><PartnershipTrigger className="blog-card-read">Dăruiește</PartnershipTrigger></article>
        <article><span className="eyebrow">03 / AJUTOR PRACTIC</span><h3>Împărtășește viziunea.</h3><p>Ajută-ne să intrăm în legătură cu biserici sau cu oameni care au aceeași viziune ori scrie-ne dacă îți dorești să vedem cum am putea sluji împreună.</p><Link className="blog-card-read" href="/ro/contact">Scrie-ne <span aria-hidden="true">↗</span></Link></article>
      </div>
    </section>
    <section className="partner-giving" id="giving" aria-labelledby="partner-giving-title">
      <span className="eyebrow" id="partner-giving-title">MODALITĂȚI DE A DĂRUI</span>
      <p>Poți dărui direct prin oricare dintre metodele de mai jos, fără a completa formularul de parteneriat.</p><GivingMethods locale="ro"/>
    </section>
    <section className="partner-vision" aria-labelledby="partner-connected-title">
      <span className="eyebrow">RĂMÂI APROAPE</span>
      <h2 id="partner-connected-title">Să continuăm drumul împreună.</h2>
      <p>Indiferent dacă alegi sau nu să ne susții financiar, ne bucurăm să păstrăm legătura. Iată unde împărtășim vești din misiune, mărturii și motive de rugăciune, pe măsură ce mergem mai departe.</p>
      <div className={layout.connections}>
        <article><div><span className="eyebrow">01 / NEWSLETTER</span><h3>Vești de la noi.</h3></div><div><p>Abonează-te pentru a primi pe e-mail vești despre slujirea noastră.</p><Link className="blog-card-read" href="/ro#stay-connected">Abonează-te <span aria-hidden="true">↗</span></Link></div></article>
        <article><div><span className="eyebrow">02 / WHATSAPP</span><h3>Urmărește-ne călătoria.</h3></div><div><p>Intră pe canalul nostru de WhatsApp pentru vești de pe drum și motive de rugăciune.</p><a className="blog-card-read" href="https://whatsapp.com/channel/0029Vb6jl7GEAKW7CeyUOx01" target="_blank" rel="noopener noreferrer">Intră pe canal <span aria-hidden="true">↗</span></a></div></article>
        <article><div><span className="eyebrow">03 / CONTACT</span><h3>Hai să vorbim.</h3></div><div><p>Ne-am bucura să auzim de la tine, să răspundem întrebărilor despre planurile noastre și să ne rugăm împreună.</p><Link className="blog-card-read" href="/ro/contact">Contactează-ne <span aria-hidden="true">↗</span></Link></div></article>
      </div>
    </section>
    <PartnerPresentation locale="ro"/>
    <PartnerFAQ locale="ro"/>
    <section className="partner-closing">
      <span className="eyebrow">ÎMPREUNĂ, PENTRU SLAVA LUI</span>
      <h2>Pentru că Isus este vrednic, iar oamenii au nevoie să-L cunoască.</h2>
      <p>Roluri diferite. Aceeași misiune. O răsplată comună.</p>
      <Link href="/ro/contact" className="button">Contactează-ne <span aria-hidden="true">↗</span></Link>
    </section>
  </main>;
}
