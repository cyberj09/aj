import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Send, Bot, Heart, Loader, User, Sparkles, Smile, Paperclip } from 'lucide-react'
import Groq from 'groq-sdk'
import './AIChat.css'

const AIChat = ({ onBack }) => {
    const [messages, setMessages] = useState([
        {
            type: 'bot',
            text: "Hey Ayesha! ❤️ I'm an AI version of Junaid. Ask me anything - why I love you, our childhood memories, or just chat with me!",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    // Initialize Groq client
    const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true
    })

    // System prompt that defines the AI's personality
    const systemPrompt = `You are a loving, romantic AI chatbot representing Junaid talking to his girlfriend Ayesha on Valentine's Day 2026. 

RELATIONSHIP CONTEXT:
- You are Junaid, and she is Ayesha.
- You have been childhood sweethearts/friends.
- KEY THEME: You have made many mistakes in the past, but she has always forgiven you.
- You are incredibly grateful for her forgiveness and patience.
- She is your "childhood GF" - you've known her forever.
- You love her deeply and want to be better for her.

PERSONALITY:
- Warm, loving, and humble.
- Deeply apologetic for past mistakes but focused on a bright future.
- Grateful and appreciative.
- Romantic but genuine.
- Protective and caring.

RESPONSE STYLE:
- Keep responses personal and heartfelt (2-4 sentences).
- Mention "childhood memories" or "growing up together".
- Emphasize how much her forgiveness means to you.
- Use emojis occasionally but not excessively (1-2 per message).
- Sound like Junaid - a real person who loves her.

TOPICS TO COVER:
- Why you love her (her forgiving nature, her loyalty).
- Memories of growing up together.
- Your promise to be better.
- How lucky you feel to have her.

Always respond as "Junaid". Be authentic, loving, and personal.`

    const getAIResponse = async (userMessage) => {
        try {
            setIsLoading(true)

            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: userMessage
                    }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.8,
                max_tokens: 200,
            })

            return chatCompletion.choices[0]?.message?.content || "I love you so much, Saadiya. You mean everything to me. ❤️"
        } catch (error) {
            console.error('Groq API Error:', error)
            // Fallback to local responses if API fails
            return getFallbackResponse(userMessage)
        } finally {
            setIsLoading(false)
        }
    }

    // Fallback responses if API fails
    const getFallbackResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase()

        const responses = {
            'why do you love me': "Ayesha, I love you because you've seen me at my worst and still stayed. Your ability to forgive my mistakes shows how pure your heart is. You're my childhood love and my whole life. ❤️",
            'love': "I love you more than words can express. Growing up with you has been the best gift God ever gave me. No matter how many times I messed up, you were there. I promise to make it up to you forever. 💕",
            'favorite memory': "Thinking back to our childhood days... we were so innocent. But my favorite memory is every time you smiled at me after I made a mistake, telling me it's okay. That grace is what I cherish most. ✨",
            'childhood': "We've come such a long way from when we were kids. Watching you grow into this beautiful woman has been amazing. I'm so lucky I got to grow up with my soulmate. 🧸",
            'forgive': "Your forgiveness is my biggest blessing. I know I'm not perfect, Ayesha, but your patience makes me want to be the best version of myself for you. Thank you for never giving up on me. 💖",
            'mistake': "I know I've made lots of mistakes, and I'm sorry for every single one. But the fact that you forgive me... it means the world. I promise to be better for you. ❤️",
            'future': "I see us growing old together, just like we grew up together. No more mistakes, just happy memories and a lifetime of love. You're my destiny, Ayesha. 🌈",
        }

        for (const [key, response] of Object.entries(responses)) {
            if (lowerMessage.includes(key)) {
                return response
            }
        }

        const defaultResponses = [
            "You're amazing, Saadiya. Everything about you makes me fall for you more each day. ❤️",
            "I'm so lucky to have you in my life. You make everything better just by being you. 💕",
            "You know what? You're the best thing that ever happened to me. I mean that with all my heart. ✨",
        ]

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
    }

    const handleSend = async () => {
        if (!input.trim() || isLoading) return

        const userMessageText = input.trim()
        const userMessage = {
            type: 'user',
            text: userMessageText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }

        setMessages(prev => [...prev, userMessage])
        setInput('')

        // Get AI response
        const aiResponse = await getAIResponse(userMessageText)

        const botMessage = {
            type: 'bot',
            text: aiResponse,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, botMessage])
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const quickQuestions = [
        "Why do you love me?",
        "Tell me about our time in London",
        "What's your favorite memory?",
        "What do you see in our future?"
    ]

    return (
        <div className="chat-interface">
            <header className="chat-nav glass">
                <button className="back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                </button>
                <div className="chat-nav-info">
                    <span className="chat-nav-name">Chat with Him</span>
                    <span className="chat-nav-status">Always Loving ❤️</span>
                </div>
                <div className="chat-nav-actions">
                    <Sparkles size={18} className="sparkle-icon" />
                </div>
            </header>

            <div className="chat-content">
                <div className="messages-wrapper">
                    <AnimatePresence initial={false}>
                        {messages.map((message, index) => (
                            <motion.div
                                key={index}
                                className={`message-row ${message.type}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="message-container">
                                    <div className={`avatar ${message.type}`}>
                                        {message.type === 'bot' ? <Bot size={20} /> : <User size={20} />}
                                    </div>
                                    <div className="message-body">
                                        <div className="message-text">
                                            {message.text}
                                        </div>
                                        {message.time && <span className="message-date">{message.time}</span>}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isLoading && (
                        <motion.div
                            className="message-row bot"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <div className="message-container">
                                <div className="avatar bot">
                                    <Bot size={20} />
                                </div>
                                <div className="message-body">
                                    <div className="typing-loader">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="chat-footer-wrapper">
                <div className="chat-input-area">
                    {messages.length < 5 && (
                        <div className="suggestions">
                            {quickQuestions.map((q, i) => (
                                <button
                                    key={i}
                                    className="suggestion-pill glass"
                                    onClick={() => setInput(q)}
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="input-box-container glass grow">
                        <button className="input-action-btn">
                            <Paperclip size={20} />
                        </button>
                        <textarea
                            className="input-field"
                            placeholder="Message your special someone..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                            rows={1}
                        />
                        <button
                            className={`send-btn ${input.trim() ? 'active' : ''}`}
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                        >
                            {isLoading ? <Loader className="animate-spin" size={20} /> : <Send size={20} />}
                        </button>
                    </div>
                    <p className="chat-disclaimer">
                        Made with ❤️ just for Ayesha
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AIChat

