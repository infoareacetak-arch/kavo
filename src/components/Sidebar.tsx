import logo from "../assets/logo_teks_Kavo.svg"

const menus = ["Workspace", "Proyek Saya", "Template", "Pengaturan"]

type Props = {
  active: string
  onSelect: (menu: string) => void
}

function Sidebar({ active, onSelect }: Props) {
  return (
    <aside className="flex w-64 flex-col bg-[#031D1D] p-5 text-white">
      <img src={logo} alt="KAVO" className="mb-8 h-6 w-auto self-start" />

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