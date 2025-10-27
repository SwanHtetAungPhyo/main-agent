import { Brain } from 'lucide-react'

interface LoadingSpinnerProps {
    message?: string
}

const LoadingSpinner = ({ message = "Loading..." }: LoadingSpinnerProps) => {
    // Dark theme only
    const bgClass = 'bg-black'
    const textSecondary = 'text-zinc-400'

    return (
        <div className={`min-h-screen ${bgClass} flex items-center justify-center`}>
            <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-6 w-6 text-white animate-pulse" />
                </div>
                <p className={`text-sm ${textSecondary}`}>{message}</p>
            </div>
        </div>
    )
}

export default LoadingSpinner