import { AGENT_IDS } from '../lib/mastra-client'

export const detectAgentType = (message: string): string => {
  const lowerMessage = message.toLowerCase()
  
  // Financial keywords
  if (lowerMessage.includes('stock') ||
      lowerMessage.includes('portfolio') ||
      lowerMessage.includes('market') ||
      lowerMessage.includes('invest') ||
      lowerMessage.includes('financial') ||
      lowerMessage.includes('trading') ||
      lowerMessage.includes('analysis') ||
      lowerMessage.includes('risk') ||
      lowerMessage.includes('return') ||
      lowerMessage.includes('dividend')) {
    return AGENT_IDS.FINANCIAL
  }
  
  // Weather keywords
  if (lowerMessage.includes('weather') ||
      lowerMessage.includes('forecast') ||
      lowerMessage.includes('temperature') ||
      lowerMessage.includes('rain') ||
      lowerMessage.includes('climate') ||
      lowerMessage.includes('storm') ||
      lowerMessage.includes('sunny') ||
      lowerMessage.includes('cloudy')) {
    return AGENT_IDS.WEATHER
  }
  
  return AGENT_IDS.GENERAL
}