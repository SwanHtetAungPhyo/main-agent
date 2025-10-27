import { motion } from 'framer-motion'
import { Play, Pause, CheckCircle, AlertTriangle } from 'lucide-react'

interface WorkflowStatsProps {}

const WorkflowStats = ({}: WorkflowStatsProps) => {
    // Dark theme only
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'

    const stats = [
        { 
            title: "Active Workflows", 
            value: "3", 
            change: "+1 today", 
            changeType: "positive", 
            icon: <Play className="h-4 w-4" /> 
        },
        { 
            title: "Completed Today", 
            value: "12", 
            change: "+4 from yesterday", 
            changeType: "positive", 
            icon: <CheckCircle className="h-4 w-4" /> 
        },
        { 
            title: "Paused", 
            value: "1", 
            change: "No change", 
            changeType: "neutral", 
            icon: <Pause className="h-4 w-4" /> 
        },
        { 
            title: "Needs Attention", 
            value: "0", 
            change: "-2 resolved", 
            changeType: "positive", 
            icon: <AlertTriangle className="h-4 w-4" /> 
        }
    ]

    return (
        <motion.div 
            className={`px-4 py-3 ${borderClass} border-b grid grid-cols-2 lg:grid-cols-4 gap-3`}
            layout
            transition={{ duration: 0.3, ease: "easeInOut" }}
        >
            {stats.map((stat, i) => (
                <motion.div 
                    key={i} 
                    className="flex items-center space-x-3"
                    layout
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <div className="p-2 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg text-white flex-shrink-0">
                        {stat.icon}
                    </div>
                    <div className="min-w-0">
                        <p className={`text-lg font-bold ${textClass} truncate`}>{stat.value}</p>
                        <p className={`text-xs ${textSecondary} truncate`}>{stat.title}</p>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    )
}

export default WorkflowStats