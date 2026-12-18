import { useState } from "react"

type Message = {
  role: "user" | "kavo"
  text: string
}

const examples = [
  "Saya butuh website untuk kafe saya",
  "Saya ingin dashboard kasir sederhana",
  "Saya perlu asisten AI untuk toko online",
  "Saya ingin otomatisasi rekap penjualan harian",
]

function ChatWorkspace() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")

  const sendMessage = (value: string) => {
    const text = value.trim()
    if (!text) return

    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      {
        role: "kavo",
        text: "Terima kasih! Nanti di tahap AI Core, aku akan menganalisis masalah ini dan merancang solusinya.",
      },
    ])
    setInput("")
  }

  return (
    <main className="flex flex-1 flex-col p-6">
      <div className="flex-1 space-y-4 overflow-y-auto">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <h2 className="font-heading text-3xl font-bold text-[#9BEA83]">
              Ceritakan masalah lu, kita jadikan solusi.
            </h2>
            <p className="mt-3 max-w-md text-[#C5F5B6]/80">
              Mulai dari masalah nyata di bisnis lu. Pilih salah satu contoh di
              bawah, atau tulis sendiri.
            </p>

            <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {examples.map((example) => (
                <button
                  key={example}
                  onClick={() => sendMessage(example)}
                  className="rounded-xl border border-[#667572]/40 bg-[#031D1D] px-4 py-3 text-left text-sm text-[#C5F5B6] hover:border-[#9BEA83]"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
          >
            <p
              className={
                m.role === "user"
                  ? "max-w-xl rounded-2xl bg-[#9BEA83] px-4 py-3 text-[#031D1D]"
                  : "max-w-xl rounded-2xl bg-[#031D1D] px-4 py-3 text-white"
              }
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder="Jelaskan masalah yang ingin lu selesaikan..."
          className="flex-1 rounded-xl bg-[#031D1D] px-4 py-3 text-white outline-none placeholder:text-[#667572]"
        />
        <button
          onClick={() => sendMessage(input)}
          className="rounded-xl bg-[#9BEA83] px-6 py-3 font-semibold text-[#031D1D] hover:bg-[#C5F5B6]"
        >
          Kirim
        </button>
      </div>
    </main>
  )
}

export default ChatWorkspace