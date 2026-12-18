import iconLogo from "../assets/logo_Icon_Kavo.svg"

function Footer() {
  return (
    <footer
      id="tentang"
      className="scroll-mt-20 border-t border-[#667572]/30 bg-[#031D1D] px-6 py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-4">
          <img src={iconLogo} alt="KAVO" className="h-8 w-auto" />
          <div>
            <p className="font-heading font-semibold text-white">KAVO</p>
            <p className="text-sm text-[#C5F5B6]/70">
              AI Solution & Agent Platform. From Problems to Possibilities.
            </p>
          </div>
        </div>

        <p className="text-sm text-[#667572]">
          © 2026 KAVO. Seluruh hak dilindungi.
        </p>
      </div>
    </footer>
  )
}

export default Footer