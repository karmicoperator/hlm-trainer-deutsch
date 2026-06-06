import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
}

export default function CodeBlock({ code, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="rounded-lg overflow-hidden border border-slate-700">
      {label && (
        <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
          <span className="text-xs text-slate-400 font-mono">{label}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400 transition-colors"
            aria-label="Code kopieren"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Kopiert!' : 'Kopieren'}
          </button>
        </div>
      )}
      <div className="terminal-block relative">
        {!label && (
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 flex items-center gap-1 text-xs text-slate-500 hover:text-amber-400 transition-colors"
            aria-label="Code kopieren"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        )}
        <pre className="text-green-400 text-xs font-mono leading-relaxed whitespace-pre-wrap">{code}</pre>
      </div>
    </div>
  );
}
