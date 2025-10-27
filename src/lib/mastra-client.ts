import { MastraClient } from "@mastra/client-js"

// Initialize Mastra Client
export const mastraClient = new MastraClient({
  baseUrl: import.meta.env.VITE_MASTRA_API_URL || "http://localhost:4111",
  retries: 3,
  backoffMs: 300,
  maxBackoffMs: 5000,
  headers: {
    "Content-Type": "application/json",
    "X-Development": "true",
  },
})

export const AGENT_IDS = {
  FINANCIAL: import.meta.env.VITE_FINANCIAL_AGENT_ID || "financial-agent",
  WEATHER: import.meta.env.VITE_WEATHER_AGENT_ID || "weather-agent",
  GENERAL: import.meta.env.VITE_GENERAL_AGENT_ID || "general-agent",
} as const

// AbortController for request cancellation
export const controller = new AbortController()

// Helper function to handle abort
export const handleAbort = () => {
  controller.abort()
}