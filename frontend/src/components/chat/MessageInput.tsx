import { useState } from 'react'

export default function MessageInput({
  channelName,
  onSend,
}: {
  channelName: string
  onSend: (content: string) => void
}) {
  const [value, setValue] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      onSend(value.trim())
      setValue('')
    }
  }

  return (
    <div className="px-4 pb-6">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`Message #${channelName}`}
        className="w-full bg-gray-600 text-gray-100 placeholder-gray-400 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  )
}