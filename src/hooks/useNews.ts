import { useQuery } from '@tanstack/react-query'
import { fetchTodaysNews } from '../services/news-api.js'

/**
 * Hook to fetch today's economic and political news
 */
export const useNews = () => {
    return useQuery({
        queryKey: ['news', 'today'],
        queryFn: async () => {
            console.log('🔄 useNews: Starting query...')
            try {
                const result = await fetchTodaysNews()
                console.log('✅ useNews: Query successful, got', result.length, 'articles')
                return result
            } catch (error) {
                console.error('❌ useNews: Query failed:', error)
                throw error
            }
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchInterval: 10 * 60 * 1000, // Refetch every 10 minutes
        retry: 2,

    })
}