import ServerSidebar from '@/components/ServerSideBar'
import ChannelSidebar from '@/components/ChannelSideBar'
import ChatWindow from './components/chat/ChatWindow'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      <ServerSidebar />
      <ChannelSidebar />
      <ChatWindow />
    </div>
  )
}