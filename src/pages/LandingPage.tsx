import { Link } from "react-router-dom"

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#062B2B] text-center">
      <h1 className="font-heading text-5xl font-bold text-[#9BEA83]">KAVO</h1>
      <p className="mt-4 text-[#C5F5B6]">Landing Page, segera dibangun.</p>
      <Link
        to="/workspace"
        className="mt-8 rounded-xl bg-[#9BEA83] px-6 py-3 font-semibold text-[#031D1D] hover:bg-[#C5F5B6]"
      >
        Buka Workspace
      </Link>
    </div>
  )
}

export default LandingPage