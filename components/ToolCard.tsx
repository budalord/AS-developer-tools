import Link from 'next/link'

interface ToolCardProps {
  name: string
  description: string
  href: string
  icon?: string
}

export default function ToolCard({ name, description, href, icon }: ToolCardProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 flex flex-col gap-4 hover:border-blue-500 transition-colors">
      {icon && <span className="text-3xl">{icon}</span>}
      <div>
        <h2 className="text-lg font-semibold text-white mb-1">{name}</h2>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
      <Link
        href={href}
        className="mt-auto inline-block text-center bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
      >
        Open Tool →
      </Link>
    </div>
  )
}