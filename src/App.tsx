import Sidebar from "./components/Sidebar"
import ChatWorkspace from "./components/ChatWorkspace"

function App() {
  return (
    <div className="flex h-screen bg-[#062B2B]">
      <Sidebar />
      <ChatWorkspace />
    </div>
  )
}

export default App