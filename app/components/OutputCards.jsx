"use client";

import { useState } from "react";

function CopyButton({ text, label = "Copy" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-600 transition"
    >
      {copied ? (
        <>
          <svg className="h-3.5 w-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}

function CharCount({ text, limit, warn = 0.85 }) {
  const len = text?.length ?? 0;
  const pct = len / limit;
  const color = pct >= 1 ? "text-red-500" : pct >= warn ? "text-amber-500" : "text-gray-400";
  return (
    <span className={`text-xs font-mono ${color}`}>
      {len}/{limit}
    </span>
  );
}

function OutputCard({ icon, label, children, copyText, charLimit }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-sm font-bold text-gray-700">{label}</span>
        </div>
        <div className="flex items-center gap-3">
          {charLimit && <CharCount text={copyText} limit={charLimit} />}
          <CopyButton text={copyText} />
        </div>
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

export default function OutputCards({ output }) {
  if (!output) return null;
  const { title, bulletPoints, description, keywords } = output;

  const allText = [
    `Title:\n${title}`,
    `\nBullet Points:\n${bulletPoints?.join("\n")}`,
    `\nDescription:\n${description}`,
    `\nBackend Keywords:\n${keywords}`,
  ].join("\n");

  return (
    <div className="space-y-4">
      {/* Export all button */}
      <div className="flex justify-end">
        <CopyButton text={allText} label="Copy All" />
      </div>

      {/* Title */}
      <OutputCard icon="🏷️" label="Product Title" copyText={title} charLimit={200}>
        <p className="text-gray-900 font-medium leading-relaxed">{title}</p>
      </OutputCard>

      {/* Bullet Points */}
      <OutputCard
        icon="✅"
        label="5 Bullet Points"
        copyText={bulletPoints?.join("\n")}
        charLimit={2500}
      >
        <ul className="space-y-2.5">
          {bulletPoints?.map((bp, i) => {
            const [first, ...rest] = bp.split("—");
            return (
              <li key={i} className="flex gap-3">
                <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {rest.length ? (
                    <>
                      <span className="font-bold text-gray-900">{first.trim()}</span>
                      {" — "}
                      {rest.join("—")}
                    </>
                  ) : bp}
                </p>
              </li>
            );
          })}
        </ul>
      </OutputCard>

      {/* Description */}
      <OutputCard icon="📝" label="Product Description" copyText={description} charLimit={2000}>
        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{description}</p>
      </OutputCard>

      {/* Backend Keywords */}
      <OutputCard icon="🔍" label="Backend Search Terms" copyText={keywords}>
        <div className="flex flex-wrap gap-1.5">
          {keywords?.split(/\s+/).filter(Boolean).map((kw, i) => (
            <span
              key={i}
              className="rounded-md bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-xs text-blue-700 font-medium"
            >
              {kw}
            </span>
          ))}
        </div>
      </OutputCard>
    </div>
  );
}
