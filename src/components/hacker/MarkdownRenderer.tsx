import React from "react";
import Link from "next/link";
import type { MarkdownBlock } from "@/lib/weeknotes";

function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
      const splitIdx = part.indexOf("](");
      const label = part.slice(1, splitIdx);
      const href = part.slice(splitIdx + 2, -1);
      if (href.startsWith("/")) {
        return (
          <Link key={i} href={href} className="hw-link">
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="hw-link"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-[3px] px-1 py-0.5 text-[12.5px]"
          style={{
            backgroundColor: "var(--hw-tag-bg)",
            color: "var(--hw-tag-ink)",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-[var(--hw-ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export default function MarkdownRenderer({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="space-y-4 text-[14px] leading-[1.7] text-[var(--hw-ink)]">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return block.level === 2 ? (
            <h2 key={idx} className="pt-3 text-[16px] font-bold">
              {renderInline(block.text)}
            </h2>
          ) : (
            <h3 key={idx} className="pt-2 text-[14.5px] font-bold">
              {renderInline(block.text)}
            </h3>
          );
        }

        if (block.type === "code") {
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-[4px] border border-[var(--hw-rule)] bg-[var(--hw-bg-alt)] p-3 text-[12.5px]"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={idx} className="space-y-1.5 list-none pl-0">
              {block.items.map((item, li) => (
                <li key={li} className="leading-relaxed">
                  <span className="mr-2 text-[var(--hw-subtle)]">-</span>
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }

        return <p key={idx}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}

