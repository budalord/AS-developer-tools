import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'DevTools Online - Free Developer Tools',
  description: 'Free online developer tools: JSON formatter, Base64 encoder, URL encoder, regex tester, timestamp converter, and more.',
}

const tools = [
  {
    name: 'JSON Formatter',
    description: 'Format, validate and beautify JSON data',
    href: '/tools/json-formatter',
    icon: '{}',
    category: 'Format',
  },
  {
    name: 'Base64 Encoder/Decoder',
    description: 'Encode and decode Base64 strings',
    href: '/tools/base64',
    icon: '64',
    category: 'Encode',
  },
  {
    name: 'URL Encoder/Decoder',
    description: 'Encode and decode URL strings',
    href: '/tools/url-encoder',
    icon: '🔗',
    category: 'Encode',
  },
  {
    name: 'Regex Tester',
    description: 'Test and debug regular expressions',
    href: '/tools/regex-tester',
    icon: '.*',
    category: 'Test',
  },
  {
    name: 'Timestamp Converter',
    description: 'Convert Unix timestamps to human-readable dates',
    href: '/tools/timestamp',
    icon: '⏱',
    category: 'Convert',
  },
  {
    name: 'Hash Generator',
    description: 'Generate MD5, SHA1, SHA256 hashes',
    href: '/tools/hash-generator',
    icon: '#',
    category: 'Generate',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Developer Tools Online
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Free, fast, and privacy-friendly developer tools. No signup required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-mono font-bold text-sm group-hover:bg-blue-100 transition-colors">
                  {tool.icon}
                </div>
                <div className="flex-1">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                    {tool.category}
                  </span>
                  <h2 className="text-lg font-semibold text-gray-900 mt-1 mb-1">
                    {tool.name}
                  </h2>
                  <p className="text-gray-500 text-sm">{tool.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}