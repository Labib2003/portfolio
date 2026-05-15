"use client";

import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

const components: Components = {
  h1: ({ children }) => (
    <h1 className="font-headline-lg text-headline-lg text-on-surface mt-xl mb-md">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-headline-md text-headline-md text-primary mt-xl mb-md">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-headline-md text-[18px] font-semibold text-on-surface mt-lg mb-sm">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-body-lg font-body-lg text-on-surface-variant mb-md leading-relaxed">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="space-y-sm mb-md">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-sm mb-md">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="flex gap-sm text-body-md font-body-md text-on-surface-variant">
      <span className="text-secondary mt-1">&gt;</span>
      <span>{children}</span>
    </li>
  ),
  code: ({ children, className }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-surface-container-high px-sm py-xs rounded text-secondary text-code-sm">
          {children}
        </code>
      );
    }
    return (
      <pre className="bg-surface-dim p-md border border-outline-variant overflow-x-auto mb-md rounded-lg font-code-sm text-code-sm text-primary/80">
        <code>{children}</code>
      </pre>
    );
  },
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => (
    <div className="overflow-x-auto mb-md">
      <table className="w-full border-collapse font-code-sm text-code-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-container-high">{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr className="border-b border-outline-variant">{children}</tr>,
  th: ({ children }) => (
    <th className="text-left px-md py-sm text-secondary font-bold uppercase tracking-wider">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-md py-sm text-on-surface-variant">{children}</td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-secondary pl-md my-md text-on-surface-variant italic">
      {children}
    </blockquote>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-primary hover:text-secondary underline underline-offset-2 transition-colors">
      {children}
    </a>
  ),
  hr: () => <hr className="border-outline-variant my-xl" />,
  strong: ({ children }) => <strong className="font-bold text-on-surface">{children}</strong>,
  em: ({ children }) => <em className="italic text-secondary">{children}</em>,
};

export default function MarkdownRenderer({ content }: { content: string }) {
  return <ReactMarkdown components={components}>{content}</ReactMarkdown>;
}
