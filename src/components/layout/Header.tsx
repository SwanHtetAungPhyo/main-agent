import { Menu, Bell } from 'lucide-react'
import { UserButton, useUser } from '@clerk/clerk-react'
import KeyboardShortcuts from '../ui/KeyboardShortcuts'

interface HeaderProps {
    setSidebarOpen: (open: boolean) => void
    sidebarCollapsed?: boolean
    setSidebarCollapsed?: (collapsed: boolean) => void
}

const Header = ({ setSidebarOpen, sidebarCollapsed, setSidebarCollapsed }: HeaderProps) => {
    const { user } = useUser()
    
    // Dark theme only
    const cardBg = 'bg-zinc-900/95 backdrop-blur-xl'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'
    const hoverBg = 'hover:bg-zinc-800'

    return (
        <header className={`sticky top-0 z-30 ${cardBg} ${borderClass} border-b`}>
            <div className="flex items-center justify-between h-16 px-6">
                <div className="flex items-center space-x-4">
                    <button onClick={() => setSidebarOpen(true)} className={`lg:hidden ${textSecondary} ${hoverBg} p-2 rounded-xl transition-all`}>
                        <Menu className="h-5 w-5" />
                    </button>
                    {sidebarCollapsed && setSidebarCollapsed && (
                        <button 
                            onClick={() => setSidebarCollapsed(false)} 
                            className={`hidden lg:flex items-center justify-center p-2.5 rounded-xl ${borderClass} border ${hoverBg} transition-all`}
                            title="Expand Sidebar (Ctrl+B)"
                        >
                            <Menu className="h-4 w-4" />
                        </button>
                    )}
                    <div>
                        <h1 className={`text-lg font-semibold ${textClass} tracking-tight`}>
                            Welcome back, {user?.firstName || 'Swan Htet Aung'}
                        </h1>
                        <p className={`text-sm ${textSecondary} font-medium`}>Here's your AI workspace overview</p>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <KeyboardShortcuts />

                    <button className={`relative p-2.5 ${textSecondary} ${hoverBg} rounded-xl transition-all`}>
                        <Bell className="h-4 w-4" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
                    </button>

                    <div className="ml-2">
                        <UserButton />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header