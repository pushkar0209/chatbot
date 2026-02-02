import { useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'

function App() {
  const [resetKey, setResetKey] = useState(0);

  const handleNewChat = () => {
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden selection:bg-indigo-500/30">
      <Sidebar onNewChat={handleNewChat} />
      <main className="flex-1 flex flex-col relative glass-panel ml-[-1px] z-10 shadow-2xl">
        <ChatWindow key={resetKey} />
      </main>
    </div>
  )
}

export default App
