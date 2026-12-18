import { Link } from "react-router-dom"

function CTA() {
  return (
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#9BEA83]/30 bg-[#031D1D] px-8 py-16 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(155,234,131,0.15),transparent_70%)]" />

        <div className="relative">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Punya masalah yang ingin <span className="text-[#9BEA83]">diselesaikan?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#C5F5B6]/80">
            Ceritakan ke KAVO hari ini. Dari satu masalah nyata, kita jadikan
            solusi yang bisa dipakai.
          </p>
          <Link
            to="/workspace"
            className="mt-8 inline-block rounded-xl bg-[#9BEA83] px-8 py-3 font-semibold text-[#031D1D] hover:bg-[#C5F5B6]"
          >
            Mulai Bangun Sekarang
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTA