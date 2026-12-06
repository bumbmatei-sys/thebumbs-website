import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog-article";
import { getBlogPost, getBlogPosts, partnershipSlug } from "@/lib/blog";
import { journalArticleMetadata } from "@/lib/journal-metadata";

const locale = "en";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts(locale).map(({ slug }) => ({ slug }));
}

async function resolvePost(params: Props["params"]) {
  const { slug } = await params;
  const post = getBlogPost(slug, locale);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props) {
  return journalArticleMetadata(await resolvePost(params), locale);
}

export default async function Page({ params }: Props) {
  const post = await resolvePost(params);
  const audioSrc = post.slug === "why-were-keeping-a-journal"
    ? "/audio/why-were-keeping-a-journal-en-cedar.mp3"
    : post.slug === partnershipSlug
      ? "/audio/why-partners-not-donors-en-cedar.mp3?v=3"
      : undefined;
  return <BlogArticle post={post} locale={locale} audioSrc={audioSrc} />;
}
