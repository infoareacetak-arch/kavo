import { useState } from "react"
import Sidebar from "../components/Sidebar"
import ChatWorkspace from "../components/ChatWorkspace"
import PreviewPanel from "../components/PreviewPanel"
import ProjectDashboard from "../components/ProjectDashboard"

function WorkspacePage() {
  const [activeMenu, setActiveMenu] = useState("Workspace")

  return (
    <div className="flex h-screen bg-[#062B2B]">
      <Sidebar active={activeMenu} onSelect={setActiveMenu} />

      {activeMenu === "Workspace" && (
        <>
          <ChatWorkspace />
          <PreviewPanel />
        </>
      )}

      {activeMenu === "Proyek Saya" && <ProjectDashboard />}

      {activeMenu !== "Workspace" && activeMenu !== "Proyek Saya" && (
        <main className="flex flex-1 items-center justify-center">
          <p className="text-[#667572]">Halaman {activeMenu} segera hadir.</p>
        </main>
      )}
    </div>
  )
}

export default WorkspacePage