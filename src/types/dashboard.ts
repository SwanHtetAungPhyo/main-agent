export interface Message {
    role: 'user' | 'assistant'
    content: string
    timestamp: Date
}

export interface Stat {
    title: string
    value: string
    change: string
    changeType: 'positive' | 'negative' | 'neutral'
    icon: React.ReactNode
}

export interface Activity {
    title: string
    time: string
    status: 'success' | 'warning' | 'info' | 'error'
}

export interface NavItem {
    icon: React.ReactNode
    label: string
    id: string
}

export interface QuickAction {
    icon: React.ReactNode
    label: string
    prompt: string
}