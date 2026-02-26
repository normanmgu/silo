import { useState } from 'react'
import { type Message, MOCK_MESSAGES, MOCK_CHANNEL } from '@/mock'
import MessageList from './MessageList'
import MessageInput from './MessageInput'

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES)

  const handleSend = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      author: 'you',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  return (
    <div className="flex flex-col flex-1 bg-gray-700 h-screen">
      <div className="px-4 py-3 border-b border-gray-900 shadow-sm flex items-center gap-2">
        <span className="text-gray-400 text-lg">#</span>
        <h3 className="text-white font-semibold text-base">{MOCK_CHANNEL.name}</h3>
      </div>
      <MessageList messages={messages} />
      <MessageInput channelName={MOCK_CHANNEL.name} onSend={handleSend} />
    </div>
  )
}