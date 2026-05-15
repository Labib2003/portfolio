import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import grayMatter from "gray-matter";
import MarkdownRenderer from "@/src/components/MarkdownRenderer";

const contentDir = path.join(process.cwd(), "content");

function getAllSlugs(): string[] {
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"));
  return files.map((f) => f.replace(/\.md$/, ""));
}

function getPost(slug: string) {
  const filePath = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = grayMatter(source);
  return { metadata: data as { title: string; date: string; tags?: string[] }, content };
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.metadata.title} | ROOT@PORTFOLIO`,
    description: `Log entry: ${post.metadata.title}`,
  };
}

export default async function LogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="py-xl">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="mb-xl pb-xl border-b border-outline-variant">
          <div className="flex items-center gap-sm font-label-md text-label-md text-tertiary uppercase mb-sm">
            <span>PATH: /ROOT/LAB/LOGS/{slug.toUpperCase()}</span>
            <span className="w-2 h-4 bg-tertiary animate-[blink_1s_step-end_infinite]" />
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface mt-sm">
            {post.metadata.title}
          </h1>
          <div className="flex items-center gap-md mt-sm text-on-surface-variant font-code-sm text-code-sm">
            <span>{post.metadata.date}</span>
            {post.metadata.tags && (
              <div className="flex gap-sm">
                {post.metadata.tags.map((t) => (
                  <span
                    key={t}
                    className="px-sm py-[2px] bg-outline-variant/30 text-on-surface-variant rounded text-[10px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-gutter">
        <article>
          <MarkdownRenderer content={post.content} />
        </article>
      </div>
    </div>
  );
}
