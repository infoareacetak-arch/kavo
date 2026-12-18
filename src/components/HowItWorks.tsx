const steps = [
  {
    number: "1",
    title: "Ceritakan masalahnya",
    desc: "Jelaskan masalah nyata di bisnis lu dengan bahasa sehari-hari. Tidak perlu istilah teknis.",
  },
  {
    number: "2",
    title: "KAVO memahami",
    desc: "AI menganalisis kebutuhan dan konteks bisnis lu, lalu menyusun rencana solusi yang tepat.",
  },
  {
    number: "3",
    title: "KAVO membangun",
    desc: "Solusi dibangun jadi website, aplikasi, atau asisten AI, dan hasilnya bisa dilihat langsung di preview.",
  },
  {
    number: "4",
    title: "Pakai dan kembangkan",
    desc: "Gunakan hasilnya, minta penyesuaian kapan saja, dan tambah kemampuan baru seiring bisnis tumbuh.",
  },
]

function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-[#031D1D] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Dari masalah ke solusi, <span className="text-[#9BEA83]">dalam empat langkah.</span>
          </h2>
          <p className="mt-4 text-[#C5F5B6]/80">
            KAVO memulai dari masalah lu, bukan dari kode.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="font-heading flex h-12 w-12 items-center justify-center rounded-full bg-[#9BEA83] text-lg font-bold text-[#031D1D]">
                {step.number}
              </div>
              <h3 className="font-heading mt-5 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-[#C5F5B6]/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks