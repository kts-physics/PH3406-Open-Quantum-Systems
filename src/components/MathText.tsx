import React from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathBlockProps> = ({
  latex,
  display = false,
  className = '',
}) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto py-1 text-slate-900 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Safely parses strings containing $$...$$ display math and $...$ inline math,
 * rendering non-math segments as standard React text nodes and math segments via KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts = React.useMemo(() => {
    const tokens: Array<{ type: 'text' | 'inline' | 'display'; value: string }> = [];
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
      } else {
        tokens.push({ type: 'inline', value: raw.slice(1, -1).trim() });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
        return (
          <MathFormula
            key={idx}
            latex={part.value}
            display={part.type === 'display'}
          />
        );
      })}
    </span>
  );
};
