import { useState, useCallback } from 'react'
import { mastraClient, AGENT_IDS } from '../lib/mastra-client'

export const useMastraAgent = (agentId: string = AGENT_IDS.GENERAL) => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  // Send message to agent
  const sendMessage = useCallback(async (
    messages: Array<{ role: string; content: string }>
  ): Promise<string> => {
    setIsLoading(true)
    setError(null)

    try {
      const agent = mastraClient.getAgent(agentId)
      
      // Convert to the format expected by Mastra
      const messageStrings = messages.map(msg => `${msg.role}: ${msg.content}`)
      
      const response = await agent.generate(messageStrings)

      return response.text || 'No response received'
    } catch (err) {
      const error = err as Error
      setError(error)
      console.error('Mastra Agent Error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [agentId])

  // Stream message from agent
  const streamMessage = useCallback(async (
    messages: Array<{ role: string; content: string }>,
    onChunk: (chunk: string) => void
  ) => {
    setIsLoading(true)
    setError(null)

    try {
      const agent = mastraClient.getAgent(agentId)
      
      // Convert to the format expected by Mastra
      const messageStrings = messages.map(msg => `${msg.role}: ${msg.content}`)
      
      const stream = await agent.stream(messageStrings)

      // Use processDataStream method
      await stream.processDataStream({
        onChunk: async (chunk: any) => {
          if (chunk.type === 'text') {
            onChunk(chunk.text || '')
          }
        }
      })
    } catch (err) {
      const error = err as Error
      setError(error)
      console.error('Mastra Streaming Error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [agentId])

  return {
    sendMessage,
    streamMessage,
    isLoading,
    error,
  }
}