"use client";
import {useEffect,useRef,useState} from "react";
import styles from "./partnership-dialog.module.css";

type Frequency="monthly"|"once";
const methods=[{id:"paypal",name:"PayPal",url:"https://www.paypal.me/MateiGBumb"},{id:"wise",name:"Wise",url:"https://wise.com/pay/me/mateigabrielb"},{id:"revolut",name:"Revolut",url:"https://revolut.me/mateibumb"},{id:"cashapp",name:"Cash App",url:"https://cash.app/$LarisaBumb"},{id:"bank",name:"Bank transfer",url:"#bank-transfer"}] as const;
const tiers=[50,100,200,500,1000];
const copy={
 en:{close:"Close",step:"Step",of:"of",head:["Let's carry the Gospel together.","We'd love to know you.","Choose how to give.","Thank you."],intro:"Choose an amount and frequency. No payment is taken here.",month:"Monthly",once:"One-time",other:"Other amount",amount:"Amount in USD",name:"Full name",email:"Email address",consent:"I agree that Matei and Larisa may store these details and contact me about my intended partnership.",updates:"I would also like to receive ministry updates and prayer requests.",privacy:"Privacy policy",anon:"Continue without sharing details",next:"Continue",back:"Back",bank:"Bank transfer",manual:"At the moment, our website does not support automatic recurring donations. If you choose monthly partnership, please make your contribution manually each month using your preferred payment method.",save:"Save intention and continue",saving:"Saving…",skip:"Continue without saving",saved:"Your partnership intention has been recorded. Thank you for sharing in the mission.",anonymous:"Thank you for your desire to share in the mission.",notPaid:"No payment has been made. Complete your gift using your chosen provider.",pay:"Open payment provider",bankAction:"View bank details",error:"We couldn't save your details. Please try again or continue without saving.",unsubscribe:"Manage newsletter subscription",newsletterFailed:"Your intention is saved, but the newsletter signup did not complete. You can subscribe separately.",welcomeFailed:"Your intention is saved, but we couldn't confirm delivery of your welcome email."},
 ro:{close:"Închide",step:"Pasul",of:"din",head:["Să ducem Evanghelia împreună.","Ne-ar plăcea să te cunoaștem.","Alege cum vrei să dăruiești.","Îți mulțumim."],intro:"Alege suma și frecvența. Nicio plată nu este efectuată aici.",month:"Lunar",once:"O singură dată",other:"Altă sumă",amount:"Suma în USD",name:"Nume complet",email:"Adresă de email",consent:"Sunt de acord ca Matei și Larisa să păstreze aceste date și să mă contacteze în legătură cu intenția mea de parteneriat.",updates:"Doresc să primesc și vești din misiune și motive de rugăciune.",privacy:"Politica de confidențialitate",anon:"Continuă fără a oferi date",next:"Continuă",back:"Înapoi",bank:"Transfer bancar",manual:"Momentan, site-ul nostru nu permite donații recurente automate. Dacă alegi parteneriatul lunar, te rugăm să dăruiești manual în fiecare lună, prin metoda de plată preferată.",save:"Salvează intenția și continuă",saving:"Se salvează…",skip:"Continuă fără salvare",saved:"Intenția ta de parteneriat a fost înregistrată. Îți mulțumim că iei parte la misiune.",anonymous:"Îți mulțumim pentru dorința de a lua parte la misiune.",notPaid:"Nu a fost efectuată nicio plată. Finalizează darul prin serviciul ales.",pay:"Deschide serviciul de plată",bankAction:"Vezi datele bancare",error:"Nu am putut salva datele. Încearcă din nou sau continuă fără salvare.",unsubscribe:"Gestionează abonamentul la newsletter",newsletterFailed:"Intenția a fost salvată, dar abonarea la newsletter nu s-a finalizat. Te poți abona separat.",welcomeFailed:"Intenția a fost salvată, dar nu am putut confirma trimiterea emailului de bun venit."}
} as const;

export function PartnershipTrigger({className,children}:{className?:string;children:React.ReactNode}){
 return <a className={className} href="#giving" onClick={e=>{if(document.getElementById("partnership-dialog")){e.preventDefault();window.dispatchEvent(new Event("open-partnership"));}}}>{children}</a>;
}

export function PartnershipDialog({locale="en",initialAmount,initialFrequency,openRequest}:{locale?:"en"|"ro";initialAmount:number|null;initialFrequency:Frequency;openRequest:number}){
 const c=copy[locale],dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null),previousRequest=useRef(0);
 const [step,setStep]=useState(0),[choice,setChoice]=useState<number|"custom"|null>(null),[custom,setCustom]=useState(""),[frequency,setFrequency]=useState<Frequency>("monthly");
 const [name,setName]=useState(""),[email,setEmail]=useState(""),[consent,setConsent]=useState(false),[updates,setUpdates]=useState(false),[anonymous,setAnonymous]=useState(false);
 const [method,setMethod]=useState<typeof methods[number]["id"]>("paypal"),[busy,setBusy]=useState(false),[error,setError]=useState(""),[saved,setSaved]=useState(false),[unsubscribe,setUnsubscribe]=useState(""),[welcomeFailed,setWelcomeFailed]=useState(false),[newsletterFailed,setNewsletterFailed]=useState(false);
 const [website,setWebsite]=useState("");
 const amount=choice==="custom"?Number(custom):choice;
 const valid=amount!==null&&Number.isFinite(amount)&&amount>=.01&&amount<=100000&&Math.abs(amount*100-Math.round(amount*100))<.00001;
 const selected=methods.find(m=>m.id===method)!;
 const money=(n:number)=>new Intl.NumberFormat(locale==="ro"?"ro-RO":"en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(n);
 useEffect(()=>{
   function open(prefill:boolean){
     if(dialog.current?.open)return;
     const a=prefill?initialAmount:null;setChoice(a!==null&&tiers.includes(a)?a:a!==null?"custom":null);setCustom(a!==null?String(a):"");setFrequency(prefill?initialFrequency:"monthly");
     setStep(a!==null?1:0);setName("");setEmail("");setConsent(false);setUpdates(false);setAnonymous(false);setMethod("paypal");setBusy(false);setError("");setSaved(false);setUnsubscribe("");setWelcomeFailed(false);setNewsletterFailed(false);setWebsite("");
     dialog.current?.showModal();
   }
   const handle=()=>open(false);window.addEventListener("open-partnership",handle);
   if(openRequest!==previousRequest.current){previousRequest.current=openRequest;open(true);}
   return()=>window.removeEventListener("open-partnership",handle);
 },[initialAmount,initialFrequency,openRequest]);
 useEffect(()=>{if(dialog.current?.open)heading.current?.focus();},[step]);
 function close(){if(!busy)dialog.current?.close();}
 async function finish(skip=false){
   if(!valid||busy)return;
   setError("");
   if(skip||anonymous){setSaved(false);setStep(3);return;}
   setBusy(true);
   try{
     const response=await fetch("/api/partnership",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name,email,consent,updates,amountCents:Math.round(amount!*100),frequency,method,locale,website})});
     const data=await response.json() as {ok?:boolean;unsubscribeUrl?:string;welcomeSent?:boolean;newsletterSaved?:boolean};
     if(!response.ok||!data.ok)throw Error("save failed");
     setSaved(true);setUnsubscribe(data.unsubscribeUrl||"");setWelcomeFailed(data.welcomeSent===false);setNewsletterFailed(updates&&data.newsletterSaved!==true);setStep(3);
   }catch{setError(c.error);}finally{setBusy(false);}
 }
 return <dialog id="partnership-dialog" ref={dialog} className={styles.dialog} aria-labelledby="partnership-dialog-title" onCancel={e=>{if(busy)e.preventDefault();}} onClick={e=>{if(e.target===dialog.current)close();}}>
   <div className={styles.body}>
     <header className={styles.top}><span>THEBUMBS</span><span>{c.step} {step+1} {c.of} 4</span><button type="button" className={styles.close} onClick={close} disabled={busy} aria-label={c.close}>×</button></header>
     <div className={styles.progress} aria-hidden="true">{[0,1,2,3].map(i=><span key={i} data-active={i<=step}/>)}</div>
     <h2 id="partnership-dialog-title" tabIndex={-1} ref={heading}>{c.head[step]}</h2>
     {step===0&&<><p>{c.intro}</p><div className={styles.frequency}><button type="button" aria-pressed={frequency==="monthly"} onClick={()=>setFrequency("monthly")}>{c.month}</button><button type="button" aria-pressed={frequency==="once"} onClick={()=>setFrequency("once")}>{c.once}</button></div><fieldset className={styles.amounts}><legend className="sr-only">{c.amount}</legend>{tiers.map(a=><label key={a}><input type="radio" name="modal-amount" checked={choice===a} onChange={()=>setChoice(a)}/>{money(a)}</label>)}<label><input type="radio" name="modal-amount" checked={choice==="custom"} onChange={()=>setChoice("custom")}/>{c.other}</label></fieldset>{choice==="custom"&&<label className={styles.field}>{c.amount}<input type="number" min=".01" max="100000" step=".01" inputMode="decimal" value={custom} onChange={e=>setCustom(e.target.value)}/></label>}{frequency==="monthly"&&<p className={styles.notice}>{c.manual}</p>}<button className={styles.primary} disabled={!valid} onClick={()=>setStep(1)}>{c.next}</button></>}
     {step===1&&<form className={styles.form} onSubmit={e=>{e.preventDefault();setAnonymous(false);setStep(2);}}>
       <label className={styles.field}>{c.name}<input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)}/></label>
       <label className={styles.field}>{c.email}<input required type="email" maxLength={254} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></label>
       <label className={styles.check}><input required type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>{c.consent}</label>
       <label className={styles.check}><input type="checkbox" checked={updates} onChange={e=>setUpdates(e.target.checked)}/>{c.updates}</label>
       <a href="/privacy" target="_blank" rel="noopener noreferrer" className={styles.text}>{c.privacy}</a>
       <div className="sr-only" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
       <button className={styles.primary} type="submit">{c.next}</button>
       <button type="button" className={styles.text} onClick={()=>{setAnonymous(true);setName("");setEmail("");setConsent(false);setUpdates(false);setStep(2);}}>{c.anon}</button>
     </form>}
     {step===2&&<><p className={styles.summary}>{valid?money(amount!):""} · {frequency==="monthly"?c.month:c.once}</p><fieldset className={styles.methods}><legend className="sr-only">{c.head[2]}</legend>{methods.map(m=><label key={m.id}><input type="radio" name="modal-method" checked={method===m.id} onChange={()=>setMethod(m.id)}/>{m.id==="bank"?c.bank:m.name}</label>)}</fieldset>{frequency==="monthly"&&<p className={styles.notice}>{c.manual}</p>}{error&&<p role="alert">{error}</p>}<button className={styles.primary} disabled={busy} onClick={()=>finish()}>{busy?c.saving:anonymous?c.next:c.save}</button>{!anonymous&&<button type="button" className={styles.text} disabled={busy} onClick={()=>finish(true)}>{c.skip}</button>}</>}
     {step===3&&<><p>{saved?c.saved:c.anonymous}</p><p className={styles.summary}>{valid?money(amount!):""} · {frequency==="monthly"?c.month:c.once}</p><p>{c.notPaid}</p>{frequency==="monthly"&&<p className={styles.notice}>{c.manual}</p>}{welcomeFailed&&<p>{c.welcomeFailed}</p>}{newsletterFailed&&<p>{c.newsletterFailed}</p>}{unsubscribe&&<a className={styles.text} href={unsubscribe}>{c.unsubscribe}</a>}<a className={styles.primary} href={selected.url} target={method==="bank"?undefined:"_blank"} rel={method==="bank"?undefined:"noopener noreferrer"} onClick={close}>{method==="bank"?c.bankAction:c.pay} {method==="bank"?"":selected.name}</a></>}
     {step>0&&step<3&&<button className={styles.text} disabled={busy} onClick={()=>{setError("");setStep(s=>s-1);}}>{c.back}</button>}
   </div>
 </dialog>;
}
