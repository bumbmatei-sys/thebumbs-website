import Link from "next/link";
import { getBlogPosts, journalPath } from "@/lib/blog";

export function BlogGrid({locale="en"}:{locale?:"en"|"ro"}) {
  const ro=locale==="ro";
  const blogPosts = getBlogPosts(locale);
  return <section className="blog-list" aria-labelledby="blog-list-heading">
    <h2 id="blog-list-heading" className="sr-only">{ro?"Articole din jurnal":"Journal articles"}</h2>
    {blogPosts.length ? <div className="blog-grid">{blogPosts.map((post)=><Link href={journalPath(locale, post.slug)} className="blog-card" key={post.slug}>
      <div className="blog-card-media">{post.cover && <img src={post.cover} alt={post.coverAlt} loading="lazy" decoding="async" style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined}/>}</div>
      <div className="blog-card-meta"><span>{post.category}</span><time dateTime={post.dateISO}>{post.date}</time></div>
      <h3>{post.title}</h3><p>{post.excerpt}</p><span className="blog-card-read">{ro?"Citește articolul":"Read article"}</span>
    </Link>)}</div> : <div className="blog-empty"><h3>{ro?"Prima noastră poveste apare în curând.":"Our first journal entry is on its way."}</h3><p>{ro?"Pregătim primele povești și fotografii din călătoria noastră. Revino în curând.":"We're preparing the first story and photographs from our journey. Check back soon."}</p></div>}
  </section>;
}