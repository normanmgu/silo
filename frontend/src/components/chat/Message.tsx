import type { Message as MessageType } from '@/mock'

export default function Message({ message }: { message: MessageType }) {
  return (
    <div className="flex gap-3 px-4 py-1 hover:bg-gray-700/30 rounded group">
      <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm shrink-0 mt-0.5">
        {message.author[0].toUpperCase()}
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-white font-semibold text-sm">{message.author}</span>
          <span className="text-gray-500 text-xs">{message.timestamp}</span>
        </div>
        <p className="text-gray-300 text-sm">{message.content}</p>
      </div>
    </div>
  )
}