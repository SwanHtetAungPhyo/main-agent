import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Paperclip, StopCircle, AlertCircle } from 'lucide-react'

import type { Message, QuickAction } from '../../types/dashboard'
import { useMastraAgent } from '../../hooks/useMastraAgent'
import { detectAgentType } from '../../utils/agentDetection'
import { AGENT_IDS } from '../../lib/mastra-client'
import MarkdownRenderer from '../ui/MarkdownRenderer'
import MarkdownDemo from '../ui/MarkdownDemo'

interface ChatAreaProps {
    messages: Message[]
    setMessages: (messages: Message[] | ((prev: Message[]) => Message[])) => void
    message: string
    setMessage: (message: string) => void
    quickActions: QuickAction[]
    handleQuickAction: (prompt: string) => void
}

const ChatArea = ({
    messages,
    setMessages,
    message,
    setMessage,
    quickActions,
    handleQuickAction
}: ChatAreaProps) => {
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const [currentAgentId, setCurrentAgentId] = useState(AGENT_IDS.GENERAL)
    const [streamingMessage, setStreamingMessage] = useState('')
    const { streamMessage, isLoading, error } = useMastraAgent(currentAgentId)
    
    // Dark theme only
    const textClass = 'text-zinc-100'
    const textSecondary = 'text-zinc-400'
    const borderClass = 'border-zinc-800'
    const hoverBg = 'hover:bg-zinc-800'
    const glassBg = 'bg-zinc-900'

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, streamingMessage])

    const handleSendMessage = async () => {
        if (!message.trim() || isLoading) return

        const userMessage: Message = {
            role: 'user',
            content: message,
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        
        // Detect which agent to use based on message content
        const detectedAgentId = detectAgentType(message)
        if (detectedAgentId !== currentAgentId) {
            setCurrentAgentId(detectedAgentId)
        }

        const messageContent = message
        setMessage('')
        setStreamingMessage('')

        try {
            // Create placeholder for streaming response
            const assistantMessagePlaceholder: Message = {
                role: 'assistant',
                content: '',
                timestamp: new Date()
            }
            
            setMessages(prev => [...prev, assistantMessagePlaceholder])

            // Use streaming for better UX
            let fullResponse = ''
            await streamMessage(
                [
                    ...messages.map(m => ({ role: m.role, content: m.content })),
                    { role: 'user', content: messageContent }
                ],
                (chunk) => {
                    fullResponse += chunk
                    setStreamingMessage(fullResponse)
                    
                    // Update the last message in real-time
                    setMessages(current => {
                        const newMessages = [...current]
                        newMessages[newMessages.length - 1] = {
                            ...assistantMessagePlaceholder,
                            content: fullResponse
                        }
                        return newMessages
                    })
                }
            )

            // Clear streaming message when done
            setStreamingMessage('')

        } catch (err) {
            console.error('Error sending message:', err)
            
            const errorMessage: Message = {
                role: 'assistant',
                content: 'Sorry, I encountered an error processing your request. Please try again.',
                timestamp: new Date()
            }
            
            setMessages(prev => [...prev, errorMessage])
        }
    }

    const handleStopGeneration = () => {
        // Note: Implement abort functionality if needed
        setStreamingMessage('')
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <div className="flex flex-col h-full">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-[80%] ${
                            msg.role === 'user'
                                ? 'bg-zinc-800 text-zinc-100'
                                : `${glassBg} ${textClass}`
                        } rounded-2xl px-5 py-3.5 border ${borderClass}`}>
                            {msg.role === 'user' ? (
                                <p className="text-sm whitespace-pre-wrap text-white">{msg.content}</p>
                            ) : (
                                <div className="text-sm">
                                    <MarkdownRenderer content={msg.content} />
                                </div>
                            )}
                            <p className={`text-xs mt-2 ${msg.role === 'user' ? 'text-zinc-300' : textSecondary}`}>
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </motion.div>
                ))}

                {/* Streaming Message */}
                {streamingMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                    >
                        <div className={`max-w-[80%] bg-zinc-900 ${textClass} rounded-xl px-4 py-3 border-l-4 border-blue-500`}>
                            <div className="text-sm">
                                <MarkdownRenderer content={streamingMessage} />
                            </div>
                            <div className="flex items-center space-x-2 mt-2">
                                <div className="flex space-x-1">
                                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                                <span className="text-xs text-blue-500">AI is typing...</span>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Loading Indicator */}
                {isLoading && !streamingMessage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className={`bg-zinc-900 rounded-xl px-4 py-3`}>
                            <div className="flex items-center space-x-2">
                                <div className="flex space-x-2">
                                    <div className={`w-2 h-2 bg-zinc-600 rounded-full animate-bounce`}></div>
                                    <div className={`w-2 h-2 bg-zinc-600 rounded-full animate-bounce`} style={{ animationDelay: '0.2s' }}></div>
                                    <div className={`w-2 h-2 bg-zinc-600 rounded-full animate-bounce`} style={{ animationDelay: '0.4s' }}></div>
                                </div>
                                <span className={`text-xs ${textSecondary}`}>Connecting to AI...</span>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Error Message */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                    >
                        <div className="max-w-[80%] bg-red-100 border border-red-300 rounded-xl px-4 py-3">
                            <div className="flex items-center space-x-2">
                                <AlertCircle className="h-4 w-4 text-red-500" />
                                <p className="text-sm text-red-700">{error.message}</p>
                            </div>
                        </div>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions Bar */}
            <div className={`px-4 py-3`}>
                <div className="flex flex-wrap gap-2 mb-3">
                    {quickActions.map((action, i) => (
                        <button
                            key={i}
                            onClick={() => handleQuickAction(action.prompt)}
                            className={`flex items-center space-x-2 px-4 py-2.5 ${borderClass} border rounded-xl ${hoverBg} transition-all text-sm font-medium ${textSecondary} hover:border-zinc-600 hover:text-zinc-200`}
                        >
                            {action.icon}
                            <span>{action.label}</span>
                        </button>
                    ))}
                    <MarkdownDemo 
                        onAddMessage={(message) => setMessages(prev => [...prev, message])}
                    />
                </div>

                {/* Input */}
                <div className={`flex items-center space-x-3 ${borderClass} border rounded-2xl px-5 py-3.5 bg-zinc-900`}>
                    <button className={`${textSecondary} ${hoverBg} p-2 rounded-xl transition-all`} title="Attach file">
                        <Paperclip className="h-5 w-5" />
                    </button>
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask your AI assistant anything..."
                        disabled={isLoading}
                        className={`flex-1 bg-transparent ${textClass} placeholder-zinc-500 focus:outline-none disabled:opacity-50 text-sm`}
                    />
                    {streamingMessage ? (
                        <button
                            onClick={handleStopGeneration}
                            className="p-2.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-all shadow-lg"
                            title="Stop generation"
                        >
                            <StopCircle className="h-4 w-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSendMessage}
                            disabled={!message.trim() || isLoading}
                            className="p-2.5 bg-zinc-700 text-zinc-100 rounded-xl hover:bg-zinc-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Send message"
                        >
                            <Send className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatArea