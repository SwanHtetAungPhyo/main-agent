import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import type { Stat } from '../../types/dashboard'

interface StatsBarProps {
    stats: Stat[]
}

const StatsBar = ({ stats }: StatsBarProps) => {
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const cardBg = 'bg-zinc-900'

    const getChangeColor = (type: string) => {
        switch (type) {
            case 'positive':
                return 'text-emerald-400'
            case 'negative':
                return 'text-rose-400'
            default:
                return 'text-blue-400'
        }
    }

    const getIconBg = (index: number) => {
        const gradients = [
            'from-violet-500 to-purple-600',
            'from-blue-500 to-cyan-600',
            'from-emerald-500 to-teal-600',
            'from-amber-500 to-orange-600'
        ]
        return gradients[index % gradients.length]
    }

    return (
        <div className={`px-6 py-4`}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <motion.div 
                        key={i} 
                        className={`${cardBg} rounded-2xl p-4 shadow-glass hover:shadow-glass-dark transition-all duration-200`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        whileHover={{ y: -2 }}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className={`p-2.5 bg-gradient-to-br ${getIconBg(i)} rounded-lg text-white shadow-lg`}>
                                {stat.icon}
                            </div>
                            {stat.changeType === 'positive' && (
                                <TrendingUp className="h-4 w-4 text-emerald-500" />
                            )}
                            {stat.changeType === 'negative' && (
                                <TrendingDown className="h-4 w-4 text-rose-500" />
                            )}
                        </div>
                        <div>
                            <p className={`text-2xl font-bold ${textClass} mb-1`}>{stat.value}</p>
                            <p className={`text-xs font-medium ${textSecondary} mb-1`}>{stat.title}</p>
                            <p className={`text-xs font-medium ${getChangeColor(stat.changeType)}`}>
                                {stat.change}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default StatsBar