export default function PoliceMobileLayout({ children }) {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#f7f7f5] px-3 sm:px-4 pt-8 pt-safe pb-24 text-slate-950">
      <div className="mx-auto w-full max-w-[840px]">{children}</div>
    </main>
  )
}
