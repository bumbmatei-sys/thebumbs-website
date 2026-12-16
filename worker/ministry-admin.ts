// Cloudflare Access signature and claims validation. Never authorize from a raw email header.
type Statement={bind(...values:(string|number|null)[]):Statement;first<T>():Promise<T|null>;all<T>():Promise<{results:T[]}>;run():Promise<{success:boolean;meta?:{changes?:number}}>};
export type AdminDB={prepare(sql:string):Statement;batch(statements:Statement[]):Promise<unknown[]>};
export type AdminEnv={NEWSLETTER_DB?:AdminDB;ADMIN_ACCESS_ISSUER?:string;ADMIN_ACCESS_AUD?:string};
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const methods=["paypal","wise","revolut","cashapp","bank","other"];
const statuses=["pending","active","paused","inactive","one_time"];
const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"private, no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex, nofollow"}});
function decode(s:string){return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(s.length/4)*4,"=")),c=>c.charCodeAt(0));}
function parse(s:string){return JSON.parse(new TextDecoder().decode(decode(s)));}
let cachedKeys:{issuer:string;expires:number;keys:(JsonWebKey&{kid?:string})[]}|undefined;
export async function adminIdentity(request:Request,env:AdminEnv):Promise<string|null>{
 try{
  const issuer=env.ADMIN_ACCESS_ISSUER,aud=env.ADMIN_ACCESS_AUD;
  if(!issuer||!aud||!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer))return null;
  const token=request.headers.get("Cf-Access-Jwt-Assertion");
  if(!token||token.length>16000)return null;
  const parts=token.split(".");if(parts.length!==3)return null;
  const [h,p,s]=parts,header=parse(h),claims=parse(p),now=Math.floor(Date.now()/1000);
  if(header.alg!=="RS256"||typeof header.kid!=="string"||claims.iss!==issuer||!Array.isArray(claims.aud)||!claims.aud.includes(aud)||typeof claims.exp!=="number"||claims.exp<=now||(claims.nbf!==undefined&&(typeof claims.nbf!=="number"||claims.nbf>now+5))||typeof claims.email!=="string"||!emailPattern.test(claims.email))return null;
  if(!cachedKeys||cachedKeys.issuer!==issuer||cachedKeys.expires<Date.now()||!cachedKeys.keys.some(k=>k.kid===header.kid)){
   const r=await fetch(issuer+"/cdn-cgi/access/certs");if(!r.ok)return null;
   const body=await r.json() as {keys:(JsonWebKey&{kid?:string})[]};if(!Array.isArray(body.keys))return null;
   cachedKeys={issuer,expires:Date.now()+300000,keys:body.keys};
  }
  const jwk=cachedKeys.keys.find(k=>k.kid===header.kid&&k.kty==="RSA");if(!jwk)return null;
  const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
  const ok=await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,decode(s).buffer as ArrayBuffer,new TextEncoder().encode(h+"."+p));
  return ok?claims.email.toLowerCase():null;
 }catch{return null;}
}
const text=(v:unknown,max=500)=>typeof v==="string"?v.trim().slice(0,max):"";
const cents=(v:unknown,max=100000000)=>typeof v==="number"&&Number.isInteger(v)&&v>=1&&v<=max?v:null;
function validDay(v:unknown){if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+"T00:00:00Z");return !isNaN(d.getTime())&&d.toISOString().slice(0,10)===v&&v<=new Date().toISOString().slice(0,10);}
async function rows<T>(db:AdminDB,sql:string,...args:(string|number|null)[]){return (await db.prepare(sql).bind(...args).all<T>()).results;}
export async function fundingProgress(env:AdminEnv){
 if(!env.NEWSLETTER_DB)return json({available:false},503);
 try{const x=await env.NEWSLETTER_DB.prepare("SELECT COALESCE(SUM(verified_monthly_cents),0) AS total FROM ministry_partners WHERE status='active'").bind().first<{total:number}>();return json({available:true,verifiedMonthlyCents:x?.total??0,goalCents:600000});}catch{return json({available:false},503);}
}
export async function adminAPI(request:Request,env:AdminEnv):Promise<Response>{
 const actor=await adminIdentity(request,env);if(!actor)return json({error:"Authentication required"},401);
 const db=env.NEWSLETTER_DB;if(!db)return json({error:"Database unavailable"},503);
 const url=new URL(request.url);
 if(request.method==="GET"){
  if(url.pathname!=="/api/admin/dashboard")return json({error:"Not found"},404);
  try{
   const month=new Date().toISOString().slice(0,7);
   const [partners,intentions,contributions,budget,expenses,subscribers,totals]=await Promise.all([
    rows(db,"SELECT p.*, (SELECT MAX(received_on) FROM ministry_contributions c WHERE c.partner_id=p.id AND c.voided_at IS NULL) AS last_contribution FROM ministry_partners p ORDER BY updated_at DESC LIMIT 1000"),
    rows(db,"SELECT i.*,p.id AS partner_id FROM partnership_intentions i JOIN ministry_partners p ON p.email=i.email ORDER BY i.created_at DESC LIMIT 1000"),
    rows(db,"SELECT c.*,p.full_name AS partner_name FROM ministry_contributions c LEFT JOIN ministry_partners p ON p.id=c.partner_id ORDER BY received_on DESC,created_at DESC LIMIT 1000"),
    rows(db,"SELECT b.*,COALESCE((SELECT SUM(e.amount_cents) FROM ministry_expenses e WHERE e.budget_id=b.id AND e.voided_at IS NULL),0) AS actual_cents FROM ministry_budget b ORDER BY sort_order"),
    rows(db,"SELECT e.*,b.title AS category FROM ministry_expenses e LEFT JOIN ministry_budget b ON b.id=e.budget_id ORDER BY paid_on DESC,created_at DESC LIMIT 1000"),
    rows(db,"SELECT full_name,email,consented_at,unsubscribed_at FROM newsletter_subscribers ORDER BY consented_at DESC LIMIT 1000"),
    db.prepare("SELECT (SELECT COUNT(*) FROM ministry_partners WHERE status='active') AS active,(SELECT COUNT(*) FROM partnership_intentions WHERE status='pending') AS pending,(SELECT COALESCE(SUM(verified_monthly_cents),0) FROM ministry_partners WHERE status='active') AS committed,(SELECT COALESCE(SUM(amount_cents),0) FROM ministry_contributions WHERE voided_at IS NULL AND substr(received_on,1,7)=?) AS received,(SELECT COALESCE(SUM(planned_cents),0) FROM ministry_budget) AS budget,(SELECT COALESCE(SUM(amount_cents),0) FROM ministry_expenses WHERE voided_at IS NULL) AS spent").bind(month).first()
   ]);
   return json({actor,month,partners,intentions,contributions,budget,expenses,subscribers,totals});
  }catch{return json({error:"Could not load administration data. Check database migrations."},503);}
 }
 if(request.method!=="POST"||url.pathname!=="/api/admin/action")return json({error:"Method not allowed"},405);
 if(request.headers.get("origin")!==url.origin||!request.headers.get("content-type")?.startsWith("application/json"))return json({error:"Invalid request origin or content type"},403);
 let d:Record<string,unknown>;try{const raw=await request.text();if(raw.length>12000)return json({error:"Request too large"},413);d=JSON.parse(raw);if(!d||typeof d!=="object"||Array.isArray(d))throw Error();}catch{return json({error:"Invalid request"},400);}
 const action=text(d.action,40),id=text(d.id,100)||crypto.randomUUID();
 try{
  let statement:Statement;let extra:Statement[]=[];
  if(action==="add_partner"){
   const name=text(d.name,120),email=text(d.email,254).toLowerCase();
   if(name.length<2||!emailPattern.test(email))return json({error:"Name and valid email required"},400);
   statement=db.prepare("INSERT INTO ministry_partners(id,email,full_name,notes) VALUES(?,?,?,?)").bind(id,email,name,text(d.notes,2000));
  }else if(action==="update_partner"){
   const status=text(d.status,20),name=text(d.name,120),verified=d.verifiedMonthlyCents;
   if(!d.id||!statuses.includes(status)||name.length<2||typeof verified!=="number"||!Number.isInteger(verified)||verified<0||verified>10000000||(status==="active"&&verified<=0)||(status!=="active"&&verified!==0))return json({error:"Invalid partner details. Active commitments require a verified monthly amount."},400);
   if(!await db.prepare("SELECT id FROM ministry_partners WHERE id=?").bind(id).first())return json({error:"Partner not found"},404);
   statement=db.prepare("UPDATE ministry_partners SET full_name=?,status=?,verified_monthly_cents=?,notes=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(name,status,verified,text(d.notes,2000),id);
  }else if(action==="review_intention"){
   const decision=text(d.decision,20);if(!d.id||!["confirmed","cancelled"].includes(decision))return json({error:"Invalid review"},400);
   const intent=await db.prepare("SELECT i.*,p.id AS partner_id FROM partnership_intentions i JOIN ministry_partners p ON p.email=i.email WHERE i.id=? AND i.status='pending'").bind(id).first<{partner_id:string;frequency:string;amount_cents:number}>();
   if(!intent)return json({error:"Pending intention not found"},404);
   // Only the explicit admin review changes commitment; it never creates a contribution.
   statement=db.prepare("UPDATE partnership_intentions SET status=? WHERE id=? AND status='pending'").bind(decision,id);
   if(decision==="confirmed"&&intent.frequency==="monthly")extra=[db.prepare("UPDATE ministry_partners SET status='active',verified_monthly_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND EXISTS(SELECT 1 FROM partnership_intentions WHERE id=? AND status='confirmed')").bind(intent.amount_cents,intent.partner_id,id)];
   if(decision==="confirmed"&&intent.frequency==="once")extra=[db.prepare("UPDATE ministry_partners SET status='one_time',updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(intent.partner_id)];
  }else if(action==="record_contribution"){
   const amount=cents(d.amountCents),day=d.date,method=text(d.method,30),partner=text(d.partnerId,100)||null;
   if(!amount||!validDay(day)||!methods.includes(method))return json({error:"Enter a valid received amount, date and method"},400);
   if(partner&&!await db.prepare("SELECT id FROM ministry_partners WHERE id=?").bind(partner).first())return json({error:"Partner not found"},404);
   statement=db.prepare("INSERT INTO ministry_contributions(id,partner_id,amount_cents,received_on,method,original_amount,note,recorded_by) VALUES(?,?,?,?,?,?,?,?)").bind(id,partner,amount,day as string,method,text(d.originalAmount,120),text(d.note,2000),actor);
  }else if(action==="record_expense"){
   const amount=cents(d.amountCents),day=d.date,category=text(d.budgetId,100)||null;
   if(!amount||!validDay(day))return json({error:"Enter a valid paid amount and date"},400);
   if(category&&!await db.prepare("SELECT id FROM ministry_budget WHERE id=?").bind(category).first())return json({error:"Budget category not found"},404);
   statement=db.prepare("INSERT INTO ministry_expenses(id,budget_id,amount_cents,paid_on,note,recorded_by) VALUES(?,?,?,?,?,?)").bind(id,category,amount,day as string,text(d.note,2000),actor);
  }else if(action==="void_contribution"||action==="void_expense"){
   if(!d.id)return json({error:"Missing record ID"},400);
   const table=action==="void_contribution"?"ministry_contributions":"ministry_expenses";
   statement=db.prepare("UPDATE "+table+" SET voided_at=CURRENT_TIMESTAMP,voided_by=? WHERE id=? AND voided_at IS NULL").bind(actor,id);
  }else return json({error:"Unknown action"},400);
  await db.batch([statement,...extra,db.prepare("INSERT INTO ministry_admin_audit(id,actor,action,target_id) VALUES(?,?,?,?)").bind(crypto.randomUUID(),actor,action,id)]);
  return json({ok:true});
 }catch{return json({error:"Action could not be saved. Check for duplicate email or record."},409);}
}
