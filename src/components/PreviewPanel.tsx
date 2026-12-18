function PreviewPanel() {
  return (
    <aside className="flex w-[420px] flex-col border-l border-[#667572]/40 bg-[#031D1D]">
      <div className="flex items-center justify-between border-b border-[#667572]/40 px-5 py-4">
        <h2 className="font-semibold text-[#C5F5B6]">Preview</h2>
        <span className="rounded-full bg-[#062B2B] px-3 py-1 text-xs text-[#9BEA83]">
          Belum ada proyek
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <p className="text-center text-sm text-[#667572]">
          Hasil aplikasi yang dibangun KAVO akan tampil di sini.
        </p>
      </div>
    </aside>
  )
}

export default PreviewPanel