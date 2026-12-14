// Shell commands in a dark block with a copy button (the BibTeX block on supermimic.github.io).
import { useState } from 'react';

export default function CodeBlock({ title, lines }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="code">
      <div className="code-head">
        <span>{title}</span>
        <button type="button" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        {lines.map((l) => (
          <div key={l}>
            <span className="ps">$ </span>
            {l}
          </div>
        ))}
      </pre>
      <p className="sr" aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </p>
    </div>
  );
}
