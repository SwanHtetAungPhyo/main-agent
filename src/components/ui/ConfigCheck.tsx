import { AlertTriangle, CheckCircle } from 'lucide-react'

const ConfigCheck = () => {
    const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
    const mastraApiUrl = import.meta.env.VITE_MASTRA_API_URL
    const financialAgentId = import.meta.env.VITE_FINANCIAL_AGENT_ID
    const weatherAgentId = import.meta.env.VITE_WEATHER_AGENT_ID
    const generalAgentId = import.meta.env.VITE_GENERAL_AGENT_ID
    const isDev = import.meta.env.DEV

    if (!isDev) return null

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 shadow-lg max-w-sm">
                <h3 className="text-white font-semibold mb-2 flex items-center">
                    Configuration Status
                </h3>
                <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                        {publishableKey ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-sm text-gray-300">
                            Clerk Publishable Key
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {mastraApiUrl ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-sm text-gray-300">
                            Mastra API URL
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {(financialAgentId && weatherAgentId && generalAgentId) ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        <span className="text-sm text-gray-300">
                            Agent IDs
                        </span>
                    </div>
                </div>
                {(!publishableKey || !mastraApiUrl || !financialAgentId || !weatherAgentId || !generalAgentId) && (
                    <div className="text-xs text-gray-400 mt-2 space-y-1">
                        {!publishableKey && (
                            <p>Add VITE_CLERK_PUBLISHABLE_KEY to your .env file</p>
                        )}
                        {!mastraApiUrl && (
                            <p>Add VITE_MASTRA_API_URL to your .env file</p>
                        )}
                        {(!financialAgentId || !weatherAgentId || !generalAgentId) && (
                            <p>Add agent IDs to your .env file</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ConfigCheck