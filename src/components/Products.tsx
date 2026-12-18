const products = [
  {
    number: "01",
    name: "KAVO Web Builder",
    desc: "Buat website dan landing page bisnis lu dari cerita masalahnya.",
    status: "Dalam pengembangan",
  },
  {
    number: "02",
    name: "KAVO App Builder",
    desc: "Bangun aplikasi bisnis dan dashboard tanpa harus bisa coding.",
    status: "Dalam pengembangan",
  },
  {
    number: "03",
    name: "KAVO AI Assistant",
    desc: "Asisten AI yang paham bisnis lu dan siap melayani pelanggan.",
    status: "Dalam pengembangan",
  },
  {
    number: "04",
    name: "KAVO Automation",
    desc: "Otomatiskan pekerjaan berulang supaya waktu lu fokus ke hal penting.",
    status: "Segera hadir",
  },
  {
    number: "05",
    name: "KAVO AI Agents",
    desc: "Agen AI yang menjalankan tugas dan proses secara cerdas, dengan izin lu.",
    status: "Segera hadir",
  },
]

function Products() {
  return (
    <section id="produk" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            Satu fondasi AI, <span className="text-[#9BEA83]">banyak solusi.</span>
          </h2>
          <p className="mt-4 text-[#C5F5B6]/80">
            Semua kemampuan KAVO bertumpu pada satu AI Core, bukan produk-produk
            yang berdiri sendiri.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-[#667572]/30 bg-[#031D1D] p-6 hover:border-[#9BEA83]/60"
            >
              <span className="font-heading text-sm text-[#9BEA83]">{p.number}</span>
              <h3 className="font-heading mt-3 text-lg font-semibold text-white">
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-[#C5F5B6]/70">{p.desc}</p>
              <span className="mt-5 inline-block rounded-full bg-[#062B2B] px-3 py-1 text-xs text-[#9BEA83]">
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products