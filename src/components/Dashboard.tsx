import { useState, useEffect } from 'react'
import { useUser } from '@clerk/clerk-react'
import { motion } from 'framer-motion'
import { ANIMATION_CONFIG } from '../utils/animations'
import {
    TrendingUp,
    BarChart3,
    FileText,
    Sparkles,
    MessageSquare,
    CreditCard
} from 'lucide-react'

// Types
import type { Message, NavItem, QuickAction } from '../types/dashboard'

import { Sidebar, Header } from './layout'

import ActivitySidebar from './dashboard/ActivitySidebar'
import { ChatArea } from './chat'
import { WorkflowArea, WorkflowStats } from './workflow'
import LoadingSpinner from './ui/LoadingSpinner'

const MastraAgentDashboard = () => {
    const { isLoaded, isSignedIn } = useUser()
    const [activeTab, setActiveTab] = useState('chat')
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed')
        return saved ? JSON.parse(saved) : false
    })
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: `# Welcome to Kinos AI Assistant 🤖

I'm your AI assistant powered by **Mastra**. I can help you with comprehensive analysis and insights.

## My Capabilities

### 📈 **Market Intelligence** 
- Real-time market data and trend analysis
- Sector analysis and opportunities
- Economic indicators and market sentiment

### 📊 **Analytics & Reports**
- View detailed analytics and insights
- Generate comprehensive reports
- Track performance metrics

### ⚖️ **Risk Assessment**
- Risk evaluation and mitigation strategies
- Data analysis and scenario planning
- Regulatory compliance insights

### 🔍 **Research & Analysis**
- Market research and competitive analysis
- Data processing and insights generation
- Trend identification and forecasting

---

I have access to advanced tools for market data, research, and comprehensive analysis. 

**What would you like to explore today?** Try one of the quick actions below or ask me anything! 💼`,
            timestamp: new Date()
        }
    ])

    // Persist sidebar collapsed state
    useEffect(() => {
        localStorage.setItem('sidebarCollapsed', JSON.stringify(sidebarCollapsed))
    }, [sidebarCollapsed])

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Handle Ctrl key combinations
            if (event.ctrlKey) {
                switch (event.key.toLowerCase()) {
                    case 'b':
                        event.preventDefault()
                        setSidebarCollapsed(!sidebarCollapsed)
                        break
                    case 'w':
                        event.preventDefault()
                        setActiveTab('workflow')
                        break
                    case 'r':
                        event.preventDefault()
                        setActiveTab('reports')
                        break
                    default:
                        break
                }
            }
            // Handle single key shortcuts
            else if (!event.ctrlKey && !event.altKey && !event.metaKey) {
                // Only trigger if not typing in an input field
                const target = event.target as HTMLElement
                if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA' && !target.isContentEditable) {
                    switch (event.key) {
                        case '1':
                            event.preventDefault()
                            setActiveTab('chat')
                            break
                        case '2':
                            event.preventDefault()
                            setActiveTab('workflow')
                            break
                        case '3':
                            event.preventDefault()
                            setActiveTab('reports')
                            break
                        default:
                            break
                    }
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [sidebarCollapsed])





    const quickActions: QuickAction[] = [
        { 
            icon: <TrendingUp className="h-4 w-4" />, 
            label: "Analyze Stock", 
            prompt: "Please analyze AAPL stock performance and provide detailed market insights with charts, tables, and formatted analysis."
        },
        { 
            icon: <CreditCard className="h-4 w-4" />, 
            label: "Analytics", 
            prompt: "Show me detailed analytics, performance metrics, and generate comprehensive reports."
        },
        { 
            icon: <BarChart3 className="h-4 w-4" />, 
            label: "Market Research", 
            prompt: "Perform comprehensive market research and analysis including trends, opportunities, and formatted insights with key metrics."
        },
        { 
            icon: <Sparkles className="h-4 w-4" />, 
            label: "Data Insights", 
            prompt: "What are the key trends and insights I should be aware of today? Please format the response with headers, bullet points, and key metrics."
        }
    ]

    const navItems: NavItem[] = [
        { icon: <MessageSquare className="h-5 w-5" />, label: "Agent", id: "chat" },
        { icon: <TrendingUp className="h-5 w-5" />, label: "Workflow", id: "workflow" },
        { icon: <FileText className="h-5 w-5" />, label: "Reports", id: "reports" }
    ]

    // Dark theme only
    const bgClass = 'bg-black'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'


    const handleQuickAction = (prompt: string) => {
        setMessage(prompt)
    }

    if (!isLoaded) {
        return <LoadingSpinner message="Initializing..." />
    }

    if (!isSignedIn) {
        return <LoadingSpinner message="Please sign in to access the dashboard" />
    }

    return (
        <div className={`h-screen overflow-hidden ${bgClass} transition-colors duration-300`}>
            <Sidebar
                navItems={navItems}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                sidebarCollapsed={sidebarCollapsed}
                setSidebarCollapsed={setSidebarCollapsed}
            />

            <motion.div 
                className="lg:pl-64 h-full flex flex-col"
                style={{ 
                    willChange: 'padding-left',
                    transform: 'translate3d(0, 0, 0)' // Enable hardware acceleration
                }}
                animate={{ 
                    paddingLeft: sidebarCollapsed ? '4rem' : '16rem' 
                }}
                transition={ANIMATION_CONFIG.sidebar.spring}
            >
                <Header
                    setSidebarOpen={setSidebarOpen}
                    sidebarCollapsed={sidebarCollapsed}
                    setSidebarCollapsed={setSidebarCollapsed}
                />

                <main className="flex-1 overflow-hidden">
                    <div className="h-full grid grid-cols-1 lg:grid-cols-4 gap-0">
                        <div className={`lg:col-span-3 flex flex-col overflow-hidden`}>
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col h-full overflow-hidden"
                            >
                                {activeTab === 'chat' && (
                                    <div className="flex-1 overflow-hidden">
                                        <ChatArea
                                            messages={messages}
                                            setMessages={setMessages}
                                            message={message}
                                            setMessage={setMessage}
                                            quickActions={quickActions}
                                            handleQuickAction={handleQuickAction}
                                        />
                                    </div>
                                )}
                                {activeTab === 'workflow' && (
                                    <>
                                        <div className="flex-shrink-0">
                                            <WorkflowStats />
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <WorkflowArea />
                                        </div>
                                    </>
                                )}
                                {activeTab === 'reports' && (
                                    <div className="flex-1 flex items-center justify-center overflow-hidden">
                                        <div className="text-center">
                                            <FileText className={`h-16 w-16 text-zinc-600 mx-auto mb-4`} />
                                            <h3 className={`text-lg font-semibold ${textClass} mb-2`}>Reports</h3>
                                            <p className={textSecondary}>Reports functionality coming soon...</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                        <div className="overflow-hidden">
                            <ActivitySidebar />
                        </div>
                    </div>
                </main>
            </motion.div>
        </div>
    )
}

export default MastraAgentDashboard