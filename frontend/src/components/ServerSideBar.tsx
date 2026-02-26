import { MOCK_SERVER } from '@/mock'

export default function ServerSidebar() {
  return (
    <div className="w-18 bg-gray-950 flex flex-col items-center py-3 gap-3 h-screen">
      <div
        className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:rounded-xl transition-all"
        title={MOCK_SERVER.name}
      >
        {MOCK_SERVER.name[0]}
      </div>
      <div className="w-8 h-px bg-gray-700" />
      {/* User icon pinned to bottom */}
      <div className="mt-auto">
        <div
          className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:bg-gray-500 transition-colors"
          title="you"
        >
          Y
        </div>
      </div>
    </div>
  )
}