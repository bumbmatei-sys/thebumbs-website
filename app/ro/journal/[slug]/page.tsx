import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog-article";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { journalArticleMetadata } from "@/lib/journal-metadata";

const locale = "ro";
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
  const audioSrc = post.slug === "when-jesus-is-worth-everything"
    ? "/audio/when-jesus-is-worth-everything-en-cedar.mp3"
    : undefined;
  return <BlogArticle post={post} locale={locale} audioSrc={audioSrc} />;
}
