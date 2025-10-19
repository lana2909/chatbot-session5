import { useState, useRef, useEffect } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { Send, Sparkles, Trash2, Menu, Settings } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '')
  const [showSettings, setShowSettings] = useState(false)
  const [tempApiKey, setTempApiKey] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Check if API key is set, if not show settings
    if (!apiKey) {
      setShowSettings(true)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    if (!apiKey) {
      alert('Silakan masukkan API Key Gemini terlebih dahulu')
      setShowSettings(true)
      return
    }

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const genAI = new GoogleGenerativeAI(apiKey)
      
      // Use gemini-pro-latest which is available in current API
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-pro-latest',
      })

      // Build conversation history
      const chat = model.startChat({
        history: messages.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        generationConfig: {
          maxOutputTokens: 2048,
        },
      })

      const result = await chat.sendMessage(input)
      const response = await result.response
      const text = response.text()

      setMessages(prev => [...prev, { role: 'assistant', content: text }])
    } catch (error) {
      console.error('Error:', error)
      let errorMessage = 'Terjadi kesalahan. '
      
      if (error.message.includes('API key')) {
        errorMessage += 'API key tidak valid. Silakan periksa kembali API key Anda.'
      } else if (error.message.includes('quota')) {
        errorMessage += 'Kuota API habis. Silakan cek penggunaan API Anda.'
      } else {
        errorMessage += error.message
      }
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `❌ ${errorMessage}` 
      }])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const clearChat = () => {
    if (confirm('Hapus semua percakapan?')) {
      setMessages([])
    }
  }

  const saveApiKey = () => {
    if (tempApiKey.trim()) {
      setApiKey(tempApiKey.trim())
      setShowSettings(false)
      alert('API Key berhasil disimpan!')
    } else {
      alert('Silakan masukkan API Key yang valid')
    }
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 bg-gray-950 flex-col">
        <div className="p-4 border-b border-gray-800">
          <button
            onClick={() => setMessages([])}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Sparkles size={20} />
            <span className="font-medium">Chat Baru</span>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-sm text-gray-400">
            <p className="mb-2 font-semibold">Tentang Aplikasi:</p>
            <p className="mb-4 text-xs">
              Chat AI menggunakan Google Gemini API. Nikmati percakapan yang cerdas dan natural.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={() => {
              setTempApiKey(apiKey)
              setShowSettings(true)
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
          >
            <Settings size={18} />
            <span>Pengaturan</span>
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-950 border-b border-gray-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden">
              <Menu size={24} />
            </button>
            <Sparkles size={24} className="text-blue-500" />
            <h1 className="text-xl font-bold">Gemini Chat</h1>
          </div>
          <button
            onClick={clearChat}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            title="Hapus percakapan"
          >
            <Trash2 size={20} />
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <Sparkles size={64} className="text-blue-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">Selamat datang di Gemini Chat</h2>
              <p className="text-gray-400 max-w-md">
                Mulai percakapan Anda dengan AI yang didukung oleh Google Gemini.
                Tanyakan apapun yang Anda ingin tahu!
              </p>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-3xl px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-100'
                  }`}
                >
                  {message.role === 'user' ? (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  ) : (
                    <div className="markdown-content">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 px-4 py-3 rounded-2xl">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-800 p-4 bg-gray-950">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pesan Anda..."
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center gap-2"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Settings size={24} />
              Pengaturan API Key
            </h2>
            <p className="text-gray-300 text-sm mb-4">
              Masukkan API Key Google Gemini Anda. Dapatkan API key gratis di{' '}
              <a
                href="https://makersuite.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Google AI Studio
              </a>
            </p>
            <input
              type="password"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              placeholder="Masukkan API Key..."
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white mb-4"
            />
            <div className="flex gap-2">
              <button
                onClick={saveApiKey}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                Simpan
              </button>
              {apiKey && (
                <button
                  onClick={() => setShowSettings(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Batal
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
