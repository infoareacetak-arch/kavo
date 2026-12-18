import Sidebar from "./components/Sidebar"
import ChatWorkspace from "./components/ChatWorkspace"
import PreviewPanel from "./components/PreviewPanel"

function App() {
  return (
    <div className="flex h-screen bg-[#062B2B]">
      <Sidebar />
      <ChatWorkspace />
      <PreviewPanel />
    </div>
  )
}

export default App