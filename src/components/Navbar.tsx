import { Link } from "react-router-dom"
import logo from "../assets/logo_teks_Kavo.svg"

const links = [
  { label: "Produk", href: "#produk" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Tentang", href: "#tentang" },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#667572]/30 bg-[#062B2B]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/">
          <img src={logo} alt="KAVO" className="h-6 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#C5F5B6] hover:text-[#9BEA83]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          to="/workspace"
          className="rounded-xl bg-[#9BEA83] px-5 py-2 text-sm font-semibold text-[#031D1D] hover:bg-[#C5F5B6]"
        >
          Mulai
        </Link>
      </div>
    </header>
  )
}

export default Navbar