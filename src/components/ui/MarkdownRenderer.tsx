import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import 'highlight.js/styles/github-dark.css'
import CodeBlock from './CodeBlock'

interface MarkdownRendererProps {
    content: string
}

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
    // Dark theme only
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-700'
    const inlineCodeBg = 'bg-zinc-700'

    return (
        <div className={`markdown-content ${textClass}`}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight, rehypeRaw]}
                components={{
                    // Headings
                    h1: ({ children }) => (
                        <h1 className={`text-2xl font-bold mb-4 ${textClass} border-b ${borderClass} pb-2`}>
                            {children}
                        </h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className={`text-xl font-semibold mb-3 ${textClass} border-b ${borderClass} pb-1`}>
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className={`text-lg font-semibold mb-2 ${textClass}`}>
                            {children}
                        </h3>
                    ),
                    h4: ({ children }) => (
                        <h4 className={`text-base font-semibold mb-2 ${textClass}`}>
                            {children}
                        </h4>
                    ),
                    h5: ({ children }) => (
                        <h5 className={`text-sm font-semibold mb-2 ${textClass}`}>
                            {children}
                        </h5>
                    ),
                    h6: ({ children }) => (
                        <h6 className={`text-xs font-semibold mb-2 ${textSecondary}`}>
                            {children}
                        </h6>
                    ),

                    // Paragraphs
                    p: ({ children }) => (
                        <p className={`mb-3 leading-relaxed ${textClass}`}>
                            {children}
                        </p>
                    ),

                    // Lists
                    ul: ({ children }) => (
                        <ul className={`mb-3 ml-4 space-y-1 ${textClass}`}>
                            {children}
                        </ul>
                    ),
                    ol: ({ children }) => (
                        <ol className={`mb-3 ml-4 space-y-1 list-decimal ${textClass}`}>
                            {children}
                        </ol>
                    ),
                    li: ({ children }) => (
                        <li className={`${textClass} list-disc`}>
                            {children}
                        </li>
                    ),

                    // Code blocks
                    pre: ({ children }) => {
                        const codeElement = children as any
                        const className = codeElement?.props?.className || ''
                        return (
                            <CodeBlock className={className}>
                                {codeElement?.props?.children || children}
                            </CodeBlock>
                        )
                    },
                    code: ({ children, className, ...props }: any) => {
                        const isInline = !className?.includes('language-')
                        if (isInline) {
                            return (
                                <code className={`${inlineCodeBg} px-1.5 py-0.5 rounded text-sm font-mono ${textClass}`}>
                                    {children}
                                </code>
                            )
                        }
                        return (
                            <code className={`${className} text-sm font-mono`} {...props}>
                                {children}
                            </code>
                        )
                    },

                    // Blockquotes
                    blockquote: ({ children }) => (
                        <blockquote className={`border-l-4 border-gray-500 pl-4 py-2 mb-3 ${textSecondary} italic`}>
                            {children}
                        </blockquote>
                    ),

                    // Links
                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-600 underline"
                        >
                            {children}
                        </a>
                    ),

                    // Tables
                    table: ({ children }) => (
                        <div className="overflow-x-auto mb-3">
                            <table className={`min-w-full border ${borderClass} rounded-lg`}>
                                {children}
                            </table>
                        </div>
                    ),
                    thead: ({ children }) => (
                        <thead className={`bg-zinc-800`}>
                            {children}
                        </thead>
                    ),
                    tbody: ({ children }) => (
                        <tbody className="divide-y divide-gray-200">
                            {children}
                        </tbody>
                    ),
                    tr: ({ children }) => (
                        <tr className={`hover:bg-zinc-800`}>
                            {children}
                        </tr>
                    ),
                    th: ({ children }) => (
                        <th className={`px-4 py-2 text-left font-semibold ${textClass} border-b ${borderClass}`}>
                            {children}
                        </th>
                    ),
                    td: ({ children }) => (
                        <td className={`px-4 py-2 ${textClass} border-b ${borderClass}`}>
                            {children}
                        </td>
                    ),

                    // Horizontal rule
                    hr: () => (
                        <hr className={`my-4 border-t ${borderClass}`} />
                    ),

                    // Strong and emphasis
                    strong: ({ children }) => (
                        <strong className={`font-bold ${textClass}`}>
                            {children}
                        </strong>
                    ),
                    em: ({ children }) => (
                        <em className={`italic ${textClass}`}>
                            {children}
                        </em>
                    ),

                    // Images
                    img: ({ src, alt }) => (
                        <img
                            src={src}
                            alt={alt}
                            className="max-w-full h-auto rounded-lg mb-3"
                        />
                    ),

                    // Task lists (GitHub Flavored Markdown)
                    input: ({ type, checked, disabled }) => {
                        if (type === 'checkbox') {
                            return (
                                <input
                                    type="checkbox"
                                    checked={checked}
                                    disabled={disabled}
                                    className="mr-2"
                                    readOnly
                                />
                            )
                        }
                        return null
                    }
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    )
}

export default MarkdownRenderer