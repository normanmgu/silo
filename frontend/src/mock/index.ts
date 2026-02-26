export const MOCK_SERVER = {
  id: '1',
  name: 'My Server',
}

export const MOCK_CHANNEL = {
  id: '1',
  name: 'general',
}

export type Message = {
  id: string
  author: string
  content: string
  timestamp: string
}

export const MOCK_MESSAGES: Message[] = [
  { id: '1', author: 'alice', content: 'hey everyone', timestamp: '12:00 PM' },
  { id: '2', author: 'bob', content: 'what is up', timestamp: '12:01 PM' },
  { id: '3', author: 'alice', content: 'not much just testing this chat app', timestamp: '12:02 PM' },
]