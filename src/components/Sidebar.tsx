const menus = ["Workspace", "Proyek Saya", "Template", "Pengaturan"]

function Sidebar() {
  return (
    <aside className="flex w-64 flex-col bg-[#031D1D] p-5 text-white">
      <h1 className="mb-8 text-2xl font-bold text-[#9BEA83]">KAVO</h1>

      <nav className="flex flex-col gap-2">
        {menus.map((menu) => (
          <button
            key={menu}
            className="rounded-lg px-3 py-2 text-left text-[#C5F5B6] hover:bg-[#062B2B]"
          >
            {menu}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar