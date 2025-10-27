import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CodeBlockProps {
    children: React.ReactNode
    className?: string
}

const CodeBlock = ({ children, className }: CodeBlockProps) => {
    const [copied, setCopied] = useState(false)
    
    // Dark theme only
    const codeBlockBg = 'bg-zinc-800'
    const borderClass = 'border-zinc-700'
    const textSecondary = 'text-zinc-400'
    const hoverBg = 'hover:bg-zinc-700'

    const handleCopy = async () => {
        const codeText = typeof children === 'string' ? children : 
            (children as any)?.props?.children || ''
        
        try {
            await navigator.clipboard.writeText(codeText)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error('Failed to copy code:', err)
        }
    }

    return (
        <div className="relative group">
            <pre className={`${codeBlockBg} rounded-lg p-4 mb-3 overflow-x-auto border ${borderClass} pr-12`}>
                <code className={className}>
                    {children}
                </code>
            </pre>
            <button
                onClick={handleCopy}
                className={`absolute top-2 right-2 p-2 rounded ${hoverBg} ${textSecondary} opacity-0 group-hover:opacity-100 transition-all duration-200`}
                title={copied ? 'Copied!' : 'Copy code'}
            >
                {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                ) : (
                    <Copy className="h-4 w-4" />
                )}
            </button>
        </div>
    )
}

export default CodeBlock