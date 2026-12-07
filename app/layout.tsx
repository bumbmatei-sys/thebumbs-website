import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
export const metadata: Metadata = {
 metadataBase: new URL("https://thebumbs.com"),
 manifest: "/manifest.webmanifest",
 icons: {
  icon: [
   { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
   { url: "/icons/thebumbs-32.png", sizes: "32x32", type: "image/png" }
  ],
  apple: [{ url: "/icons/thebumbs-180.png", sizes: "180x180", type: "image/png" }]
 },
 title: {default:"THEBUMBS | Sharing Jesus Across Nations",template:"%s | THEBUMBS"},
 description:"Meet Matei and Larisa Bumb. Follow their evangelism and discipleship journey, explore upcoming missions, and learn how to partner in the Gospel.",
 openGraph:{type:"website",siteName:"THEBUMBS",locale:"en_US",title:"THEBUMBS | Sharing Jesus Across Nations",description:"Meet Matei and Larisa Bumb and follow their Gospel mission across nations.",url:"https://thebumbs.com"},
 twitter:{card:"summary",title:"THEBUMBS | Sharing Jesus Across Nations",description:"Evangelism, discipleship, and a journey of faith across nations."},
 robots:{index:true,follow:true}
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><a href="#main-content" className="skip-link">Skip to content</a><div className="container"><Navigation/><div id="main-content">{children}</div><SiteFooter/></div></body></html>}