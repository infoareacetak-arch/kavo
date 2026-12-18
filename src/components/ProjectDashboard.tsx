const projects = [
  { name: "Website Kafe", type: "Web Builder", status: "Draft" },
  { name: "Dashboard Kasir", type: "App Builder", status: "Selesai" },
  { name: "Asisten Toko Online", type: "AI Assistant", status: "Draft" },
]

function ProjectDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-8">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#9BEA83]">Proyek Saya</h2>
        <button className="rounded-xl bg-[#9BEA83] px-5 py-3 font-semibold text-[#031D1D] hover:bg-[#C5F5B6]">
          + Proyek Baru
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => (
          <div key={p.name} className="rounded-2xl bg-[#031D1D] p-5">
            <p className="text-sm text-[#667572]">{p.type}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{p.name}</h3>
            <span className="mt-4 inline-block rounded-full bg-[#062B2B] px-3 py-1 text-xs text-[#9BEA83]">
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  )
}

export default ProjectDashboard