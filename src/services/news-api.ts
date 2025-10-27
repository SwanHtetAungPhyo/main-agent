// News API service for fetching economic and political news
const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY
const NEWS_API_BASE_URL = 'https://newsapi.org/v2'

export interface NewsArticle {
  title: string
  description: string
  url: string
  urlToImage: string | null
  publishedAt: string
  source: {
    id: string | null
    name: string
  }
  category: 'economic' | 'political'
}

export interface NewsResponse {
  status: string
  totalResults: number
  articles: NewsArticle[]
}

/**
 * Fetch economic and political news from today
 */
export const fetchTodaysNews = async (): Promise<NewsArticle[]> => {
  console.log('🔍 News API Debug - Starting fetch...')
  console.log('🔑 API Key available:', !!NEWS_API_KEY)
  console.log('🔑 API Key (first 10 chars):', NEWS_API_KEY?.substring(0, 10) + '...')
  
  if (!NEWS_API_KEY || NEWS_API_KEY === 'your_news_api_key_here') {
    console.log('⚠️ No valid API key found, using mock data')
    return getMockNews()
  }

  try {
    // Use last 3 days instead of just today to ensure we get articles
    const today = new Date()
    const threeDaysAgo = new Date(today.getTime() - (3 * 24 * 60 * 60 * 1000))
    const fromDate = threeDaysAgo.toISOString().split('T')[0]
    const toDate = today.toISOString().split('T')[0]
    
    console.log('📅 Fetching news from:', fromDate, 'to:', toDate)
    
    // Build URLs with broader date range
    const economicUrl = `${NEWS_API_BASE_URL}/everything?` +
      `q=(economy OR economic OR finance OR financial OR market OR stock OR inflation OR GDP OR recession OR investment)&` +
      `from=${fromDate}&` +
      `to=${toDate}&` +
      `language=en&` +
      `sortBy=publishedAt&` +
      `pageSize=15&` +
      `apiKey=${NEWS_API_KEY}`
    
    const politicalUrl = `${NEWS_API_BASE_URL}/everything?` +
      `q=(politics OR political OR government OR policy OR election OR congress OR senate OR president OR legislation)&` +
      `from=${fromDate}&` +
      `to=${toDate}&` +
      `language=en&` +
      `sortBy=publishedAt&` +
      `pageSize=15&` +
      `apiKey=${NEWS_API_KEY}`

    console.log('🌐 Economic URL:', economicUrl.replace(NEWS_API_KEY, 'API_KEY_HIDDEN'))
    console.log('🏛️ Political URL:', politicalUrl.replace(NEWS_API_KEY, 'API_KEY_HIDDEN'))
    
    // Fetch economic news
    console.log('📈 Fetching economic news...')
    const economicResponse = await fetch(economicUrl)
    console.log('📈 Economic response status:', economicResponse.status, economicResponse.statusText)

    // Fetch political news
    console.log('🏛️ Fetching political news...')
    const politicalResponse = await fetch(politicalUrl)
    console.log('🏛️ Political response status:', politicalResponse.status, politicalResponse.statusText)

    if (!economicResponse.ok || !politicalResponse.ok) {
      const economicError = !economicResponse.ok ? await economicResponse.text() : null
      const politicalError = !politicalResponse.ok ? await politicalResponse.text() : null
      
      console.error('❌ API Response Errors:')
      if (economicError) console.error('Economic API Error:', economicError)
      if (politicalError) console.error('Political API Error:', politicalError)
      
      // Try fallback to top headlines
      console.log('🔄 Trying fallback to top headlines...')
      return await fetchTopHeadlines()
    }

    const economicData: NewsResponse = await economicResponse.json()
    const politicalData: NewsResponse = await politicalResponse.json()

    console.log('📊 Economic articles found:', economicData.articles?.length || 0)
    console.log('🏛️ Political articles found:', politicalData.articles?.length || 0)
    console.log('📊 Economic data status:', economicData.status)
    console.log('🏛️ Political data status:', politicalData.status)

    // Check for API errors in response
    if (economicData.status === 'error' || politicalData.status === 'error') {
      console.error('❌ API returned error status')
      console.error('Economic error:', economicData)
      console.error('Political error:', politicalData)
      throw new Error('API returned error status')
    }

    // Combine and categorize articles
    const economicArticles: NewsArticle[] = (economicData.articles || []).map(article => ({
      ...article,
      category: 'economic' as const
    }))

    const politicalArticles: NewsArticle[] = (politicalData.articles || []).map(article => ({
      ...article,
      category: 'political' as const
    }))

    // Combine, shuffle, and limit to 15 articles
    const allArticles = [...economicArticles, ...politicalArticles]
      .filter(article => article.title && article.description)
      .sort(() => Math.random() - 0.5)
      .slice(0, 15)

    console.log('✅ Successfully processed', allArticles.length, 'articles')
    console.log('📰 Sample article titles:', allArticles.slice(0, 3).map(a => a.title))

    return allArticles
  } catch (error) {
    console.error('❌ Error fetching news:', error)
    console.log('🔄 Falling back to mock data')
    return getMockNews()
  }
}

/**
 * Fallback function to fetch top headlines
 */
const fetchTopHeadlines = async (): Promise<NewsArticle[]> => {
  console.log('📰 Fetching top headlines as fallback...')
  
  try {
    const businessUrl = `${NEWS_API_BASE_URL}/top-headlines?category=business&country=us&pageSize=10&apiKey=${NEWS_API_KEY}`
    const generalUrl = `${NEWS_API_BASE_URL}/top-headlines?category=general&country=us&pageSize=10&apiKey=${NEWS_API_KEY}`
    
    const [businessResponse, generalResponse] = await Promise.all([
      fetch(businessUrl),
      fetch(generalUrl)
    ])
    
    console.log('📈 Business headlines status:', businessResponse.status)
    console.log('📰 General headlines status:', generalResponse.status)
    
    if (!businessResponse.ok && !generalResponse.ok) {
      throw new Error('Both headline endpoints failed')
    }
    
    const articles: NewsArticle[] = []
    
    if (businessResponse.ok) {
      const businessData = await businessResponse.json()
      const businessArticles = businessData.articles?.map((article: any) => ({
        ...article,
        category: 'economic' as const
      })) || []
      articles.push(...businessArticles)
    }
    
    if (generalResponse.ok) {
      const generalData = await generalResponse.json()
      const generalArticles = generalData.articles?.map((article: any) => ({
        ...article,
        category: 'political' as const
      })) || []
      articles.push(...generalArticles.slice(0, 5)) // Limit general news
    }
    
    console.log('✅ Fallback successful, got', articles.length, 'articles')
    return articles.slice(0, 15)
    
  } catch (error) {
    console.error('❌ Fallback failed:', error)
    throw error
  }
}

/**
 * Test function to check API connectivity
 */
export const testNewsAPI = async () => {
  console.log('🧪 Testing News API connectivity...')
  console.log('🔑 API Key:', NEWS_API_KEY ? 'Present' : 'Missing')
  
  if (!NEWS_API_KEY) {
    console.log('❌ No API key found')
    return false
  }

  try {
    // Test with a simple query
    const testUrl = `${NEWS_API_BASE_URL}/top-headlines?country=us&pageSize=1&apiKey=${NEWS_API_KEY}`
    console.log('🌐 Test URL:', testUrl.replace(NEWS_API_KEY, 'API_KEY_HIDDEN'))
    
    const response = await fetch(testUrl)
    console.log('📡 Response status:', response.status, response.statusText)
    
    const data = await response.json()
    console.log('📊 Response data:', data)
    
    return response.ok && data.status === 'ok'
  } catch (error) {
    console.error('❌ Test failed:', error)
    return false
  }
}

/**
 * Mock news data as fallback
 */
const getMockNews = (): NewsArticle[] => {
  const today = new Date().toISOString()
  
  return [
    {
      title: "Federal Reserve Signals Potential Rate Changes Amid Economic Uncertainty",
      description: "The Federal Reserve hints at possible interest rate adjustments as economic indicators show mixed signals for the coming quarter.",
      url: "#",
      urlToImage: null,
      publishedAt: today,
      source: { id: null, name: "Economic Times" },
      category: 'economic'
    },
    {
      title: "Congressional Budget Committee Reviews Infrastructure Spending",
      description: "House and Senate leaders meet to discuss the allocation of federal funds for infrastructure projects across multiple states.",
      url: "#",
      urlToImage: null,
      publishedAt: today,
      source: { id: null, name: "Political Wire" },
      category: 'political'
    },
    {
      title: "Stock Market Shows Resilience Despite Global Trade Tensions",
      description: "Major indices maintain stability as investors navigate ongoing international trade negotiations and supply chain concerns.",
      url: "#",
      urlToImage: null,
      publishedAt: today,
      source: { id: null, name: "Market Watch" },
      category: 'economic'
    },
    {
      title: "State Governors Convene for Economic Development Summit",
      description: "Regional leaders gather to discuss strategies for attracting business investment and creating jobs in their respective states.",
      url: "#",
      urlToImage: null,
      publishedAt: today,
      source: { id: null, name: "Government News" },
      category: 'political'
    },
    {
      title: "Consumer Confidence Index Reaches New Quarterly High",
      description: "Latest economic data shows increased consumer optimism, with spending patterns indicating strong retail sector performance.",
      url: "#",
      urlToImage: null,
      publishedAt: today,
      source: { id: null, name: "Business Journal" },
      category: 'economic'
    }
  ]
}