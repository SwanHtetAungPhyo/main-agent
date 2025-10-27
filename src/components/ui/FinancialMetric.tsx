interface FinancialMetricProps {
    type?: 'positive' | 'negative' | 'neutral'
    children: React.ReactNode
}

const FinancialMetric = ({ type = 'neutral', children }: FinancialMetricProps) => {
    const getColorClasses = () => {
        switch (type) {
            case 'positive':
                return 'bg-green-100 text-green-800 border-green-200'
            case 'negative':
                return 'bg-red-100 text-red-800 border-red-200'
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200'
        }
    }

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColorClasses()}`}>
            {children}
        </span>
    )
}

export default FinancialMetric