import { useState } from 'react';
import "./codeBlock.css"

interface CodeBlockProps {
    code: string;
    label?: string;
    language?: string;
    showCopy?: boolean;
    className?: string;
}

export function CodeBlock({
                              code,
                              label,
                              showCopy = true,
                              className = '',
                          }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code.trim());
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Ignore if clipboard permission is blocked in browser/presentation mode
        }
    };

    return (
        <div className={`code-block ${className}`.trim()}>
            {(label || showCopy) && (
                <div className="code-block-bar">
                    {showCopy && (
                        <button
                            type="button"
                            className="code-block-copy"
                            onClick={handleCopy}
                        >
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                    )}
                </div>
            )}
            <pre className="code-block-pre">
        <code className={`code-block-code`}>
          {code.trim()}
        </code>
      </pre>
        </div>
    );
}