import type { AdminEnv } from "./ministry-admin";
const cookieName="__Host-ministry-admin";
const lifetime=8*60*60;
const iterations=100000;
const enc=new TextEncoder();
const hex=(bytes:Uint8Array)=>Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
const unhex=(value:string)=>Uint8Array.from(value.match(/../g)||[],s=>parseInt(s,16));
async function digest(value:string){return hex(new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(value))));}
const cookie=(value:string,age:number)=>cookieName+"="+value+"; Path=/; Max-Age="+age+"; Secure; HttpOnly; SameSite=Strict";
const response=(body:unknown,status=200,session?:string)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"private, no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex, nofollow",...(session!==undefined?{"set-cookie":session}:{})}});
export function adminHost(request:Request){const u=new URL(request.url);return u.protocol==="https:"&&(u.hostname==="admin.thebumbs.com"||/^[a-z0-9-]+-thebumbs-website\.bumbmatei-bee\.workers\.dev$/.test(u.hostname));}
function token(request:Request){const v=request.headers.get("cookie")?.split(";").map(v=>v.trim()).find(v=>v.startsWith(cookieName+"="))?.slice(cookieName.length+1);return v&&/^[a-f0-9]{64}$/.test(v)?v:null;}
export async function adminIdentity(request:Request,env:AdminEnv):Promise<string|null>{
 if(!adminHost(request)||!env.NEWSLETTER_DB)return null;
 const value=token(request);if(!value)return null;
 try{const row=await env.NEWSLETTER_DB.prepare("SELECT u.display_name FROM ministry_admin_sessions s JOIN ministry_admin_users u ON u.username=s.username WHERE s.token_hash=? AND s.expires_at>? AND u.enabled=1").bind(await digest(value),Math.floor(Date.now()/1000)).first<{display_name:string}>();return row?.display_name??null;}catch{return null;}
}
async function derive(password:string,salt:string,count:number){
 const key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);
 const derived=await crypto.subtle.deriveBits({name:"PBKDF2",salt:unhex(salt).buffer as ArrayBuffer,iterations:count,hash:"SHA-512"},key,256);
 return hex(new Uint8Array(derived));
}
function equal(a:string,b:string){let diff=a.length^b.length;for(let i=0;i<64;i++)diff|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return diff===0;}
const accessIssuer="https://rough-hat-bc2b.cloudflareaccess.com";
const accessAudience="f89c6ab2feb618facb3683e0b108e917b114bb063c06e32817b5b31c6dd10541";
// The inbox verified by Cloudflare selects the account; setup never trusts a client-supplied username.
const setupAccounts=[
 {emailDigest:"fdf74f5851b988f14fa7b181ae08fbda2b8bc70e3304a20afb4d17df6870fa15",username:"matei",displayName:"Matei"},
 {emailDigest:"9878f91fe124e62a66c4bbbea69d29922da723ab3e237b1da1f392e0896175a8",username:"larisa",displayName:"Larisa"},
] as const;
const decode=(v:string)=>Uint8Array.from(atob(v.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
async function verifiedSetupAccount(request:Request){
 if(new URL(request.url).hostname!=="admin.thebumbs.com")return null;
 const assertion=request.headers.get("Cf-Access-Jwt-Assertion");
 if(!assertion||assertion.length>10000)return null;
 try{
  const parts=assertion.split(".");if(parts.length!==3)return null;
  const [h,p,sig]=parts,parse=(v:string)=>JSON.parse(new TextDecoder().decode(decode(v)));
  const header=parse(h),payload=parse(p),now=Math.floor(Date.now()/1000);
  if(header.alg!=="RS256"||typeof header.kid!=="string"||payload.iss!==accessIssuer||!Array.isArray(payload.aud)||!payload.aud.includes(accessAudience)||typeof payload.exp!=="number"||payload.exp<=now||typeof payload.iat!=="number"||payload.iat>now+60||(typeof payload.nbf==="number"&&payload.nbf>now+60)||typeof payload.email!=="string")return null;
  const emailDigest=await digest(payload.email.trim().toLowerCase());
  const account=setupAccounts.find(a=>a.emailDigest===emailDigest);
  if(!account)return null;
  const certs=await fetch(accessIssuer+"/cdn-cgi/access/certs",{signal:AbortSignal.timeout(6000)});
  if(!certs.ok)return null;
  const {keys}=await certs.json() as {keys:Array<JsonWebKey & {kid?:string}>};
  const jwk=keys.find(k=>k.kid===header.kid&&k.kty==="RSA");
  if(!jwk)return null;
  const key=await crypto.subtle.importKey("jwk",jwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
  const valid=await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,decode(sig).buffer as ArrayBuffer,enc.encode(h+"."+p));
  return valid?account:null;
 }catch{return null;}
}
export async function adminAuth(request:Request,env:AdminEnv){
 if(!adminHost(request))return response({error:"Not found"},404);
 const url=new URL(request.url),db=env.NEWSLETTER_DB;
 if(request.method!=="POST"||request.headers.get("origin")!==url.origin||!request.headers.get("content-type")?.startsWith("application/json"))return response({error:"Invalid request"},403);
 if(!db)return response({error:"Sign-in unavailable"},503);
 try{
  if(url.pathname==="/api/admin/logout"){
   const value=token(request);if(value)await db.prepare("DELETE FROM ministry_admin_sessions WHERE token_hash=?").bind(await digest(value)).run();
   return response({ok:true},200,cookie("",0));
  }
  if(url.pathname==="/api/admin/setup"){
   const account=await verifiedSetupAccount(request);
   if(!account)return response({error:"First-time setup requires your verified Cloudflare email session."},403);
   if(Number(request.headers.get("content-length")||0)>2048)return response({error:"Invalid request"},400);
   const raw=await request.text();if(raw.length>2048)return response({error:"Invalid request"},400);
   let data:unknown;try{data=JSON.parse(raw);}catch{return response({error:"Invalid request"},400);}
   const password=data&&typeof data==="object"&&"password" in data?data.password:null;
   if(typeof password!=="string"||password.length<16||password.length>256)return response({error:"Choose a new password of at least 16 characters."},400);
   if(await db.prepare("SELECT 1 FROM ministry_admin_users WHERE username=?").bind(account.username).first())return response({error:"Your account is already set up. Use Sign in instead."},409);
   const salt=hex(crypto.getRandomValues(new Uint8Array(32)));
   const result=await db.prepare("INSERT OR IGNORE INTO ministry_admin_users(username,display_name,password_salt,password_hash,iterations) VALUES(?,?,?,?,?)").bind(account.username,account.displayName,salt,await derive(password,salt,iterations),iterations).run();
   if(!result.success)return response({error:"Could not set your password."},503);
   if(!result.meta?.changes)return response({error:"Your account is already set up. Use Sign in instead."},409);
   return response({ok:true,username:account.displayName});
  }
  if(url.pathname!=="/api/admin/login")return response({error:"Not found"},404);
  if(Number(request.headers.get("content-length")||0)>2048)return response({error:"Invalid request"},400);
  const raw=await request.text();if(raw.length>2048)return response({error:"Invalid request"},400);
  let d:unknown;try{d=JSON.parse(raw);}catch{return response({error:"Invalid request"},400);}
  if(!d||typeof d!=="object"||Array.isArray(d))return response({error:"Invalid request"},400);
  const {username,password}=d as Record<string,unknown>;
  if(typeof username!=="string"||typeof password!=="string"||username.length>64||password.length>256||!username.trim()||!password)return response({error:"Invalid username or password"},401);
  const user=username.trim().toLowerCase(),now=Math.floor(Date.now()/1000),window=Math.floor(now/900);
  const ip=request.headers.get("CF-Connecting-IP")||"unknown";
  const bucket=await digest("login:"+ip+":"+window);
  const limit=await db.prepare("INSERT INTO ministry_admin_login_limits(bucket,attempts,expires_at) VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts").bind(bucket,(window+1)*900).first<{attempts:number}>();
  if(!limit||limit.attempts>8)return response({error:"Too many attempts. Try again in 15 minutes."},429);
  // Global per-account throttling also limits distributed guessing.
  const accountBucket=await digest("account:"+user+":"+window);
  const accountLimit=await db.prepare("INSERT INTO ministry_admin_login_limits(bucket,attempts,expires_at) VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts").bind(accountBucket,(window+1)*900).first<{attempts:number}>();
  if(!accountLimit||accountLimit.attempts>30)return response({error:"Too many attempts. Try again in 15 minutes."},429);
  const record=await db.prepare("SELECT username,password_salt,password_hash,iterations,enabled FROM ministry_admin_users WHERE username=?").bind(user).first<{username:string;password_salt:string;password_hash:string;iterations:number;enabled:number}>();
  // Equalize the expensive operation for nonexistent accounts.
  const candidate=await derive(password,record?.password_salt||"00".repeat(32),record?.iterations||iterations);
  if(!equal(candidate,record?.password_hash||"00".repeat(32))||!record||record.enabled!==1)return response({error:"Invalid username or password"},401);
  const value=hex(crypto.getRandomValues(new Uint8Array(32))),hash=await digest(value),old=token(request);
  const statements=[db.prepare("DELETE FROM ministry_admin_sessions WHERE expires_at<=?").bind(now),db.prepare("DELETE FROM ministry_admin_login_limits WHERE expires_at<=?").bind(now),db.prepare("INSERT INTO ministry_admin_sessions(token_hash,username,expires_at) VALUES(?,?,?)").bind(hash,record.username,now+lifetime)];
  if(old)statements.push(db.prepare("DELETE FROM ministry_admin_sessions WHERE token_hash=?").bind(await digest(old)));
  await db.batch(statements);
  return response({ok:true},200,cookie(value,lifetime));
 }catch{return response({error:"Sign-in unavailable. Please try again."},503);}
}
