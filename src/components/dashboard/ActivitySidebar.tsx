import { BarChart3, ExternalLink, Clock, TrendingUp, Vote, RefreshCw, Bug } from 'lucide-react'
import { useNews } from '../../hooks/useNews.js'
import { testNewsAPI } from '../../services/news-api.js'
import type { NewsArticle } from '../../services/news-api'

interface ActivitySidebarProps {}

const ActivitySidebar = ({}: ActivitySidebarProps) => {
    const { data: news, isLoading, error, refetch } = useNews()
    
    // Dark theme only
    const cardBg = 'bg-zinc-900'
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'
    const hoverBg = 'hover:bg-zinc-800'

    const getCategoryIcon = (category: NewsArticle['category']) => {
        switch (category) {
            case 'economic':
                return <TrendingUp className="h-3 w-3 text-green-500" />
            case 'political':
                return <Vote className="h-3 w-3 text-blue-500" />
            default:
                return <Clock className="h-3 w-3 text-gray-500" />
        }
    }

    const formatTimeAgo = (publishedAt: string) => {
        const now = new Date()
        const published = new Date(publishedAt)
        const diffInHours = Math.floor((now.getTime() - published.getTime()) / (1000 * 60 * 60))
        
        if (diffInHours < 1) {
            const diffInMinutes = Math.floor((now.getTime() - published.getTime()) / (1000 * 60))
            return `${diffInMinutes}m ago`
        } else if (diffInHours < 24) {
            return `${diffInHours}h ago`
        } else {
            return published.toLocaleDateString()
        }
    }

    return (
        <div className={`hidden lg:flex lg:flex-col ${cardBg} h-full`}>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Today's News */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-sm font-semibold ${textClass}`}>Today's News</h3>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => refetch()}
                            className={`p-1 rounded ${textSecondary} ${hoverBg} transition-all`}
                            title="Refresh news"
                        >
                            <RefreshCw className="h-3 w-3" />
                        </button>
                        <button
                            onClick={async () => {
                                console.log('🧪 Running API test...')
                                const result = await testNewsAPI()
                                console.log('🧪 API test result:', result)
                                alert(`API Test ${result ? 'PASSED' : 'FAILED'} - Check console for details`)
                            }}
                            className={`p-1 rounded ${textSecondary} ${hoverBg} transition-all`}
                            title="Test API"
                        >
                            <Bug className="h-3 w-3" />
                        </button>
                        <span className={`text-xs ${textSecondary}`}>Economic & Political</span>
                    </div>
                </div>
                
                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-8 space-y-2">
                        <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                        <p className={`text-xs ${textSecondary}`}>Loading news...</p>
                        <p className={`text-xs ${textSecondary} opacity-75`}>Check console for details</p>
                    </div>
                )}

                {error && (
                    <div className={`p-3 ${borderClass} border rounded-lg text-center`}>
                        <p className={`text-xs ${textSecondary} mb-2`}>Unable to load news</p>
                        <p className={`text-xs ${textSecondary} font-mono`}>
                            {error?.message || 'Unknown error'}
                        </p>
                        <button
                            onClick={() => {
                                console.log('📊 Full error details:', error)
                                console.log('📊 News data:', news)
                            }}
                            className={`mt-2 text-xs ${textSecondary} underline`}
                        >
                            Log error details
                        </button>
                    </div>
                )}

                {news && Array.isArray(news) && (
                    <div className="space-y-3">
                        {news.slice(0, 8).map((article: NewsArticle, i: number) => (
                            <a
                                key={i}
                                href={article.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`block p-3 ${borderClass} border rounded-lg ${hoverBg} transition-all cursor-pointer group`}
                            >
                                <div className="flex items-start space-x-2">
                                    {getCategoryIcon(article.category)}
                                    <div className="min-w-0 flex-1">
                                        <p className={`text-xs ${textClass} font-medium leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors`}>
                                            {article.title}
                                        </p>
                                        <div className="flex items-center justify-between mt-1">
                                            <p className={`text-xs ${textSecondary}`}>
                                                {article.source.name}
                                            </p>
                                            <div className="flex items-center space-x-1">
                                                <p className={`text-xs ${textSecondary}`}>
                                                    {formatTimeAgo(article.publishedAt)}
                                                </p>
                                                <ExternalLink className={`h-2.5 w-2.5 ${textSecondary} opacity-0 group-hover:opacity-100 transition-opacity`} />
                                            </div>
                                        </div>
                                        {article.description && (
                                            <p className={`text-xs ${textSecondary} mt-1 line-clamp-2`}>
                                                {article.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                )}
            </div>

            {/* Analytics Preview */}
            <div className={`${borderClass} border rounded-lg p-4`}>
                <h3 className={`text-sm font-semibold ${textClass} mb-3`}>Analytics Overview</h3>
                <div className={`h-32 bg-zinc-800 rounded-lg flex items-center justify-center`}>
                    <BarChart3 className={`h-8 w-8 ${textSecondary}`} />
                </div>
                <button className="w-full mt-3 text-xs text-gray-500 hover:text-gray-700 font-medium">
                    View Full Analytics
                </button>
            </div>
            </div>
        </div>
    )
}

export default ActivitySidebar