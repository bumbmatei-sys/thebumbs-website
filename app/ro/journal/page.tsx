import { JournalMissionNotes } from "@/components/journal-mission-notes";
import { BlogGrid } from "@/components/blog-grid";
export const metadata={title:"Jurnal",description:"Povești, lecții și momente de credință, oriunde ne conduce Dumnezeu.",alternates:{canonical:"/ro/journal",languages:{en:"/journal",ro:"/ro/journal"}}};
export default function JournalRo(){return <main className="blog-page journal-page" lang="ro"><header className="blog-hero"><h1>Jurnalul nostru</h1><p>Povești, lecții și momente de credință, oriunde ne conduce Dumnezeu.</p></header><BlogGrid locale="ro"/><JournalMissionNotes locale="ro"/></main>;}
