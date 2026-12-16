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
