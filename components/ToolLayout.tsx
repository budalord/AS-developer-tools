import Link from 'next/link'

interface ToolLayoutProps {
  title: string
  description: string
  children: React.ReactNode
}

export default function ToolLayout({ title, description, children }: ToolLayoutProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <nav className="mb-6 text-sm text-slate-400 flex items-center gap-2">
        <Link href="/" className="hover:text-sky-400 transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-slate-300">{title}</span>
      </nav>

      <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
      <p className="text-slate-400 mb-8">{description}</p>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        {children}
      </div>
    </div>
  )
}