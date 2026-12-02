"use client";

import { Marked } from "marked";
import { sanitizeHtml } from "@/lib/sanitize";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const safeUrl = (u: string) => /^(https?:|mailto:)/i.test(u);

// Raw HTML and images are escaped/dropped, links limited to http(s)/mailto, so the string is
// safe even on the server render (sanitizeHtml is a no-op there); the client sanitizes again.
const md = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html: ({ text }) => esc(text),
    image: ({ text }) => esc(text),
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      return safeUrl(href)
        ? `<a href="${esc(href)}" rel="noopener nofollow ugc">${label}</a>`
        : label;
    },
    heading({ tokens, depth }) {
      const t = Math.min(Math.max(depth + 1, 2), 4); // page already has an h1
      return `<h${t}>${this.parser.parseInline(tokens)}</h${t}>\n`;
    },
  },
});

/** User-written markdown, rendered as safe HTML. */
export function Markdown({ text, className = "" }: { text: string; className?: string }) {
  const html = sanitizeHtml(md.parse(text, { async: false }));
  return <div className={`md ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** One-line-ish plain text from markdown, for cards and clamps. */
export function excerpt(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
