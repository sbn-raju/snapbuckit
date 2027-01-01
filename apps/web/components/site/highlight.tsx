import { Fragment } from "react";

// A small TypeScript/shell tokenizer. It covers the snippets on this site
// without shipping a full highlighting library to the browser.
const TOKEN =
  /((?<!:)\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\}|(?<=^|\n)#[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|(\b(?:import|export|from|const|let|async|await|function|return|new|try|catch|throw|if|else|type|interface|typeof|null|undefined|true|false)\b)|(\b\d+\b)|(<\/?[A-Za-z][\w.]*|\/?>(?=\s|$|<))|(\b[A-Z][A-Za-z]+\b)|(\b[a-zA-Z_]\w*(?=\())/g;

// One class per capture group in TOKEN, in order.
const colors = [
  "text-slate-400 italic", // comment
  "text-[#a5e3c3]", // string
  "text-[#7cb7ff]", // keyword
  "text-[#f3c78b]", // number
  "text-[#7cb7ff]", // JSX tag
  "text-[#8be0f5]", // type
  "text-[#e8d9a0]", // function call
];

export function Highlight({ code }: { code: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const kind = match.slice(1).findIndex(Boolean);
    if (match.index > last) out.push(code.slice(last, match.index));
    out.push(
      <span key={match.index} className={colors[kind]}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  out.push(<Fragment key="end">{code.slice(last)}</Fragment>);
  return <>{out}</>;
}
