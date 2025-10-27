interface KeyboardShortcutProps {
    keys: string[]
    description: string
}

const KeyboardShortcut = ({ keys, description }: KeyboardShortcutProps) => {
    // Dark theme only
    const textSecondary = 'text-zinc-400'
    const bgSecondary = 'bg-zinc-800'

    return (
        <div className={`flex items-center space-x-2 text-xs ${textSecondary}`}>
            <span>{description}</span>
            <div className="flex items-center space-x-1">
                {keys.map((key, index) => (
                    <span key={index} className="flex items-center">
                        <kbd className={`px-1.5 py-0.5 rounded text-xs font-mono ${bgSecondary}`}>
                            {key}
                        </kbd>
                        {index < keys.length - 1 && <span className="mx-1">+</span>}
                    </span>
                ))}
            </div>
        </div>
    )
}

export default KeyboardShortcut