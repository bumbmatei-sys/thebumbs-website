import { JournalMissionNotes } from "@/components/journal-mission-notes";
import { BlogGrid } from "@/components/blog-grid";
export const metadata={title:"Journal",description:"Stories, lessons, and moments of faith from wherever God leads us.",alternates:{canonical:"/journal",languages:{en:"/journal",ro:"/ro/journal"}}};
export default function Journal(){return <main className="blog-page journal-page"><header className="blog-hero"><h1>Our journal</h1><p>Stories, lessons, and moments of faith from wherever God leads us.</p></header><BlogGrid/><JournalMissionNotes/></main>;}
