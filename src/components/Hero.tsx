import { Link } from "react-router-dom"

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(155,234,131,0.18),transparent_70%)]" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-20 text-center">
        <span className="rounded-full border border-[#9BEA83]/40 bg-[#031D1D] px-4 py-1 text-xs text-[#9BEA83]">
          AI Solution & Agent Platform
        </span>

        <h1 className="font-heading mt-6 text-4xl font-bold leading-tight text-white md:text-6xl">
          From Problems to{" "}
          <span className="text-[#9BEA83]">Possibilities.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-[#C5F5B6]/80 md:text-lg">
          Ceritakan masalah nyata di bisnis lu. KAVO memahaminya, merancang
          solusinya, lalu membangunnya jadi aplikasi yang bisa langsung dipakai.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/workspace"
            className="rounded-xl bg-[#9BEA83] px-7 py-3 font-semibold text-[#031D1D] hover:bg-[#C5F5B6]"
          >
            Mulai Bangun
          </Link>
          <a
            href="#cara-kerja"
            className="rounded-xl border border-[#667572]/60 px-7 py-3 font-semibold text-[#C5F5B6] hover:border-[#9BEA83]"
          >
            Lihat Cara Kerja
          </a>
        </div>

        <div className="mt-14 w-full max-w-2xl rounded-2xl border border-[#667572]/30 bg-[#031D1D] p-4 text-left shadow-2xl">
          <p className="px-2 pb-3 text-sm text-[#667572]">
            Contoh: "Toko saya butuh sistem kasir dan laporan penjualan harian."
          </p>
          <div className="flex items-center justify-between rounded-xl bg-[#062B2B] px-4 py-3">
            <span className="text-sm text-[#667572]">
              Jelaskan masalah yang ingin lu selesaikan...
            </span>
            <span className="rounded-lg bg-[#9BEA83] px-4 py-1.5 text-sm font-semibold text-[#031D1D]">
              Kirim
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero