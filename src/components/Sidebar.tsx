const menus = ["Workspace", "Proyek Saya", "Template", "Pengaturan"]

type Props = {
  active: string
  onSelect: (menu: string) => void
}

function Sidebar({ active, onSelect }: Props) {
  return (
    <aside className="flex w-64 flex-col bg-[#031D1D] p-5 text-white">
      <h1 className="font-heading mb-8 text-2xl font-bold text-[#9BEA83]">KAVO</h1>

      <nav className="flex flex-col gap-2">
        {menus.map((menu) => (
          <button
            key={menu}
            onClick={() => onSelect(menu)}
            className={
              menu === active
                ? "rounded-lg bg-[#062B2B] px-3 py-2 text-left font-semibold text-[#9BEA83]"
                : "rounded-lg px-3 py-2 text-left text-[#C5F5B6] hover:bg-[#062B2B]"
            }
          >
            {menu}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar