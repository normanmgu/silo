import type { Message as MessageType } from '@/mock'
import Message from './Message'

export default function MessageList({ messages }: { messages: MessageType[] }) {
  return (
    <div className="flex-1 overflow-y-auto flex flex-col gap-1 py-4">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
    </div>
  )
}