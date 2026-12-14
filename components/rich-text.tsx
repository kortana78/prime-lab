import { Math } from "@/components/math";

const MATH_SPLIT = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
const SCRIPT_SPLIT = /(\^\{[^{}]+\}|_\{[^{}]+\})/g;

/** Renders ^{...} as <sup> and _{...} as <sub> in plain prose. */
function renderScripts(text: string, keyPrefix: string) {
  const parts = text.split(SCRIPT_SPLIT);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-s${i}`;
    if (part.startsWith("^{") && part.endsWith("}")) {
      return <sup key={key}>{part.slice(2, -1)}</sup>;
    }
    if (part.startsWith("_{") && part.endsWith("}")) {
      return <sub key={key}>{part.slice(2, -1)}</sub>;
    }
    return <span key={key}>{part}</span>;
  });
}

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(MATH_SPLIT);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
      return <Math key={key} tex={part.slice(2, -2)} display />;
    }
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return <Math key={key} tex={part.slice(1, -1)} />;
    }
    return <span key={key}>{renderScripts(part, key)}</span>;
  });
}

export function RichText({ text, className = "" }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n{2,}/);
  return (
    <div className={`prose-lab ${className}`}>
      {paragraphs.map((para, i) => (
        <p key={i} className="whitespace-pre-line">
          {renderInline(para, `p${i}`)}
        </p>
      ))}
    </div>
  );
}
