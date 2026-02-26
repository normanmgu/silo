import { MOCK_SERVER, MOCK_CHANNEL } from '@/mock'

export default function ChannelSidebar() {
  return (
    <div className="w-60 bg-gray-800 flex flex-col h-screen">
      <div className="px-4 py-3 border-b border-gray-900 shadow-sm">
        <h2 className="text-white font-semibold text-base">{MOCK_SERVER.name}</h2>
      </div>
      <div className="flex-1 px-2 pt-4">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider px-2 mb-1">
          Text Channels
        </p>
        <div className="flex items-center gap-1 px-2 py-1 rounded text-gray-300 bg-gray-700 cursor-pointer">
          <span className="text-gray-400 text-lg">#</span>
          <span className="text-sm">{MOCK_CHANNEL.name}</span>
        </div>
      </div>
    </div>
  )
}