import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Keyboard, X } from 'lucide-react'

interface KeyboardShortcutsProps {}

const KeyboardShortcuts = ({}: KeyboardShortcutsProps) => {
    const [isOpen, setIsOpen] = useState(false)

    // Dark theme only
    const cardBg = 'bg-zinc-900'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'
    const hoverBg = 'hover:bg-zinc-800'

    const shortcuts = [
        {
            category: 'Navigation',
            items: [
                { keys: ['Ctrl', 'W'], description: 'Switch to Workflow tab' },
                { keys: ['Ctrl', 'R'], description: 'Switch to Reports tab' },
                { keys: ['Ctrl', 'B'], description: 'Toggle sidebar collapse' },
                { keys: ['1'], description: 'Switch to Agent tab' },
                { keys: ['2'], description: 'Switch to Workflow tab' },
                { keys: ['3'], description: 'Switch to Reports tab' }
            ]
        },
        {
            category: 'Chat',
            items: [
                { keys: ['Enter'], description: 'Send message' },
                { keys: ['Shift', 'Enter'], description: 'New line in message' }
            ]
        }
    ]

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`p-2 rounded-lg ${textSecondary} ${hoverBg} transition-all group relative`}
                title="Keyboard Shortcuts"
            >
                <Keyboard className="h-4 w-4" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/50 z-50"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        >
                            <div className={`${cardBg} ${borderClass} border rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto`}>
                                {/* Header */}
                                <div className={`flex items-center justify-between p-6 ${borderClass} border-b`}>
                                    <div className="flex items-center space-x-2">
                                        <Keyboard className={`h-5 w-5 ${textClass}`} />
                                        <h2 className={`text-lg font-semibold ${textClass}`}>
                                            Keyboard Shortcuts
                                        </h2>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className={`p-1 rounded ${textSecondary} ${hoverBg} transition-all`}
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="p-6 space-y-6">
                                    {shortcuts.map((category, categoryIndex) => (
                                        <div key={categoryIndex}>
                                            <h3 className={`text-sm font-semibold ${textClass} mb-3`}>
                                                {category.category}
                                            </h3>
                                            <div className="space-y-2">
                                                {category.items.map((shortcut, shortcutIndex) => (
                                                    <div
                                                        key={shortcutIndex}
                                                        className="flex items-center justify-between"
                                                    >
                                                        <span className={`text-sm ${textSecondary}`}>
                                                            {shortcut.description}
                                                        </span>
                                                        <div className="flex items-center space-x-1">
                                                            {shortcut.keys.map((key, keyIndex) => (
                                                                <div key={keyIndex} className="flex items-center">
                                                                    <kbd className={`px-2 py-1 rounded text-xs font-mono bg-zinc-800 text-zinc-300 border ${borderClass}`}>
                                                                        {key}
                                                                    </kbd>
                                                                    {keyIndex < shortcut.keys.length - 1 && (
                                                                        <span className={`mx-1 text-xs ${textSecondary}`}>+</span>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className={`px-6 py-4 ${borderClass} border-t`}>
                                    <p className={`text-xs ${textSecondary} text-center`}>
                                        Press <kbd className={`px-1 py-0.5 rounded font-mono bg-zinc-800`}>?</kbd> to toggle this help
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default KeyboardShortcuts