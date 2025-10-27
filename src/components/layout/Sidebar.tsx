import { motion, AnimatePresence } from 'framer-motion'
import { Brain, HelpCircle, ChevronRight, X, ChevronLeft, Menu } from 'lucide-react'

import type { NavItem } from '../../types/dashboard'
import { ANIMATION_CONFIG } from '../../utils/animations'

interface SidebarProps {
    navItems: NavItem[]
    activeTab: string
    setActiveTab: (tab: string) => void
    sidebarOpen: boolean
    setSidebarOpen: (open: boolean) => void
    sidebarCollapsed: boolean
    setSidebarCollapsed: (collapsed: boolean) => void
}

const Sidebar = ({ navItems, activeTab, setActiveTab, sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed }: SidebarProps) => {
    // Dark theme only
    const cardBg = 'bg-zinc-900 border-r border-zinc-800'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'
    const hoverBg = 'hover:bg-zinc-800'

    const getKeyboardShortcut = (itemId: string) => {
        switch (itemId) {
            case 'workflow':
                return 'Ctrl+W'
            case 'reports':
                return 'Ctrl+R'
            default:
                return null
        }
    }

    const getTooltipText = (item: NavItem) => {
        const shortcut = getKeyboardShortcut(item.id)
        return shortcut ? `${item.label} (${shortcut})` : item.label
    }

    const sidebarVariants = {
        expanded: {
            width: 256,
            transition: ANIMATION_CONFIG.sidebar.spring
        },
        collapsed: {
            width: 64,
            transition: ANIMATION_CONFIG.sidebar.spring
        }
    }

    const contentVariants = {
        expanded: {
            opacity: 1,
            transition: {
                delay: 0.1,
                ...ANIMATION_CONFIG.sidebar.content
            }
        },
        collapsed: {
            opacity: 0,
            transition: {
                duration: 0.1
            }
        }
    }

    const iconVariants = {
        expanded: {
            scale: 1,
            transition: {
                delay: 0.1,
                ...ANIMATION_CONFIG.sidebar.content
            }
        },
        collapsed: {
            scale: 1,
            transition: ANIMATION_CONFIG.sidebar.content
        }
    }

    const SidebarContent = () => (
        <div className="flex flex-col flex-1 overflow-hidden">
            {/* Header */}
            <div className={`flex items-center h-16 ${borderClass} border-b ${sidebarCollapsed ? 'justify-center px-3' : 'justify-between px-6'}`}>
                <div className={`flex items-center ${sidebarCollapsed ? '' : 'space-x-3'}`}>
                    <motion.div
                        className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0"
                        variants={iconVariants}
                        animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
                    >
                        <Brain className="h-5 w-5 text-zinc-100" />
                    </motion.div>
                    <AnimatePresence>
                        {!sidebarCollapsed && (
                            <motion.span
                                className={`text-xl font-bold ${textClass} whitespace-nowrap tracking-tight`}
                                variants={contentVariants}
                                initial="collapsed"
                                animate="expanded"
                                exit="collapsed"
                            >
                                Kinos
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            className="flex items-center space-x-2"
                            variants={contentVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed"
                        >
                            <button
                                onClick={() => setSidebarCollapsed(true)}
                                className={`hidden lg:block p-1 rounded ${textSecondary} ${hoverBg} transition-all group relative`}
                                title="Collapse Sidebar (Ctrl+B)"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                <div className={`absolute right-full mr-2 px-3 py-2 ${cardBg} ${borderClass} border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap`}>
                                    <div className="flex flex-col space-y-1">
                                        <span className={`text-xs ${textClass}`}>Collapse</span>
                                        <div className="flex items-center space-x-1">
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>Ctrl</kbd>
                                            <span className={`text-xs ${textSecondary}`}>+</span>
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>B</kbd>
                                        </div>
                                    </div>
                                </div>
                            </button>
                            <button onClick={() => setSidebarOpen(false)} className={`lg:hidden ${textSecondary}`}>
                                <X className="h-5 w-5" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav className={`flex-1 py-6 space-y-1 ${sidebarCollapsed ? 'px-2' : 'px-3'}`}>
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => {
                            setActiveTab(item.id)
                            setSidebarOpen(false)
                        }}
                        className={`w-full flex items-center rounded-xl transition-all group relative ${sidebarCollapsed ? 'justify-center p-3' : 'justify-between px-4 py-3'
                            } ${activeTab === item.id
                                ? 'bg-zinc-800 text-zinc-100'
                                : `${textSecondary} ${hoverBg}`
                            }`}
                        title={sidebarCollapsed ? getTooltipText(item) : ''}
                    >
                        <div className={`flex items-center ${sidebarCollapsed ? '' : 'space-x-3'}`}>
                            <motion.div
                                variants={iconVariants}
                                animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
                            >
                                {item.icon}
                            </motion.div>
                            <AnimatePresence>
                                {!sidebarCollapsed && (
                                    <motion.div
                                        className="flex items-center space-x-2"
                                        variants={contentVariants}
                                        initial="collapsed"
                                        animate="expanded"
                                        exit="collapsed"
                                    >
                                        <span className="text-sm font-medium whitespace-nowrap">
                                            {item.label}
                                        </span>
                                        {getKeyboardShortcut(item.id) && (
                                            <span className={`text-xs ${textSecondary} font-mono`}>
                                                {getKeyboardShortcut(item.id)}
                                            </span>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <AnimatePresence>
                            {!sidebarCollapsed && activeTab === item.id && (
                                <motion.div
                                    variants={contentVariants}
                                    initial="collapsed"
                                    animate="expanded"
                                    exit="collapsed"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Tooltip for collapsed state */}
                        {sidebarCollapsed && (
                            <div className={`absolute left-full ml-2 px-3 py-2 ${cardBg} ${borderClass} border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none`}>
                                <div className="flex flex-col space-y-1">
                                    <span className={`text-xs ${textClass}`}>{item.label}</span>
                                    {getKeyboardShortcut(item.id) && (
                                        <div className="flex items-center space-x-1">
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>
                                                {getKeyboardShortcut(item.id)?.split('+')[0]}
                                            </kbd>
                                            <span className={`text-xs ${textSecondary}`}>+</span>
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>
                                                {getKeyboardShortcut(item.id)?.split('+')[1]}
                                            </kbd>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </button>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className={`py-4 space-y-1 ${borderClass} border-t ${sidebarCollapsed ? 'px-2' : 'px-3'}`}>
                <button className={`w-full flex items-center rounded-lg ${textSecondary} ${hoverBg} transition-all group relative ${sidebarCollapsed ? 'justify-center p-3' : 'space-x-3 px-3 py-2.5'
                    }`} title={sidebarCollapsed ? "Help" : ""}>
                    <HelpCircle className="h-5 w-5 flex-shrink-0" />
                    <AnimatePresence>
                        {!sidebarCollapsed && (
                            <motion.span
                                className="text-sm font-medium whitespace-nowrap"
                                variants={contentVariants}
                                initial="collapsed"
                                animate="expanded"
                                exit="collapsed"
                            >
                                Help
                            </motion.span>
                        )}
                    </AnimatePresence>
                    {sidebarCollapsed && (
                        <div className={`absolute left-full ml-2 px-2 py-1 ${cardBg} ${borderClass} border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none`}>
                            <span className={`text-xs ${textClass}`}>Help</span>
                        </div>
                    )}
                </button>

                {/* Expand Button - only show when collapsed */}
                <AnimatePresence>
                    {sidebarCollapsed && (
                        <motion.div
                            className={`${borderClass} border-t pt-3`}
                            variants={contentVariants}
                            initial="collapsed"
                            animate="expanded"
                            exit="collapsed"
                        >
                            <button
                                onClick={() => setSidebarCollapsed(false)}
                                className={`w-full flex items-center justify-center p-3 rounded-lg ${textSecondary} ${hoverBg} transition-all group relative`}
                                title="Expand Sidebar (Ctrl+B)"
                            >
                                <Menu className="h-5 w-5" />
                                <div className={`absolute left-full ml-2 px-3 py-2 ${cardBg} ${borderClass} border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none`}>
                                    <div className="flex flex-col space-y-1">
                                        <span className={`text-xs ${textClass}`}>Expand</span>
                                        <div className="flex items-center space-x-1">
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>Ctrl</kbd>
                                            <span className={`text-xs ${textSecondary}`}>+</span>
                                            <kbd className={`px-1 py-0.5 rounded text-xs font-mono bg-zinc-700`}>B</kbd>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )

    return (
        <>
            {/* Desktop Sidebar */}
            <motion.aside
                className={`hidden lg:fixed lg:inset-y-0 lg:flex lg:flex-col ${cardBg} ${borderClass} border-r z-30`}
                style={{
                    willChange: 'width',
                    transform: 'translate3d(0, 0, 0)' // Enable hardware acceleration
                }}
                variants={sidebarVariants}
                animate={sidebarCollapsed ? 'collapsed' : 'expanded'}
                initial={sidebarCollapsed ? 'collapsed' : 'expanded'}
            >
                <SidebarContent />
            </motion.aside>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setSidebarOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30
                            }}
                            className={`fixed inset-y-0 left-0 w-64 ${cardBg} z-50 lg:hidden`}
                        >
                            <div className="flex flex-col flex-1">
                                <div className={`flex items-center justify-between h-16 px-6 ${borderClass} border-b`}>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                                            <Brain className="h-5 w-5 text-white" />
                                        </div>
                                        <span className={`text-lg font-bold ${textClass}`}>Kinos AI</span>
                                    </div>
                                    <button onClick={() => setSidebarOpen(false)} className={`${textSecondary}`}>
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                <nav className="flex-1 px-3 py-6 space-y-1">
                                    {navItems.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                setActiveTab(item.id)
                                                setSidebarOpen(false)
                                            }}
                                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${activeTab === item.id
                                                ? 'bg-gradient-to-r from-gray-700 to-gray-900 text-white'
                                                : `${textSecondary} ${hoverBg}`
                                                }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                {item.icon}
                                                <span className="text-sm font-medium">{item.label}</span>
                                            </div>
                                            {activeTab === item.id && <ChevronRight className="h-4 w-4" />}
                                        </button>
                                    ))}
                                </nav>

                                <div className={`px-3 py-4 space-y-1 ${borderClass} border-t`}>
                                    <button className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg ${textSecondary} ${hoverBg} transition-all`}>
                                        <HelpCircle className="h-5 w-5" />
                                        <span className="text-sm font-medium">Help</span>
                                    </button>
                                </div>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default Sidebar