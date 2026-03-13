'use client'

import { useState, useMemo } from 'react'
import ToolLayout from '@/components/ToolLayout'
import CopyButton from '@/components/CopyButton'

interface Match {
  index: number
  length: number
  value: string
  groups: Record<string, string> | null
  captures: string[]
}

function parseMatches(pattern: string, flags: string, input: string): { matches: Match[]; error: string | null } {
  if (!pattern) return { matches: [], error: null }
  try {
    const effectiveFlags = flags.includes('g') ? flags : flags + 'g'
    const regex = new RegExp(pattern, effectiveFlags)
    const matches: Match[] = []
    let m: RegExpExecArray | null
    while ((m = regex.exec(input)) !== null) {
      matches.push({
        index: m.index,
        length: m[0].length,
        value: m[0],
        groups: m.groups ?? null,
        captures: m.slice(1),
      })
      if (m[0].length === 0) regex.lastIndex++
    }
    return { matches, error: null }
  } catch (e) {
    return { matches: [], error: (e as Error).message }
  }
}

function HighlightedText({ text, matches }: { text: string; matches: Match[] }) {
  if (!matches.length) return <span className="whitespace-pre-wrap break-all">{text}</span>

  const parts: { str: string; highlight: boolean }[] = []
  let cursor = 0
  for (const m of matches) {
    if (m.index > cursor) parts.push({ str: text.slice(cursor, m.index), highlight: false })
    parts.push({ str: text.slice(m.index, m.index + m.length), highlight: true })
    cursor = m.index + m.length
  }
  if (cursor < text.length) parts.push({ str: text.slice(cursor), highlight: false })

  return (
    <span className="whitespace-pre-wrap break-all">
      {parts.map((p, i) =>
        p.highlight ? (
          <mark key={i} className="bg-yellow-300 dark:bg-yellow-600 text-black dark:text-white rounded px-0.5">
            {p.str}
          </mark>
        ) : (
          <span key={i}>{p.str}</span>
        )
      )}
    </span>
  )
}const FLAG_OPTIONS = [
  { flag: 'g', label: 'g', title: 'Global — find all matches' },
  { flag: 'i', label: 'i', title: 'Case insensitive' },
  { flag: 'm', label: 'm', title: 'Multiline — ^ and $ match line boundaries' },
  { flag: 's', label: 's', title: 'Dotall — . matches newline' },
]

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [testStr, setTestStr] = useState('')

  const toggleFlag = (f: string) =>
    setFlags(prev => (prev.includes(f) ? prev.replace(f, '') : prev + f))

  const { matches, error } = useMemo(
    () => parseMatches(pattern, flags, testStr),
    [pattern, flags, testStr]
  )

  const matchSummary = matches.length
    ? `${matches.length} match${matches.length > 1 ? 'es' : ''}`
    : pattern && !error
    ? 'No matches'
    : ''

  return (
    <ToolLayout
      title="Regex Tester"
      description="Test regular expressions with real-time highlighting, flag toggles, and capture group inspection."
    >
      <div className="space-y-6">
        {/* Pattern input */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Regular Expression
          </label>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-lg select-none">/</span>
            <input
              value={pattern}
              onChange={e => setPattern(e.target.value)}
              placeholder="e.g. (\w+)@(\w+\.\w+)"
              spellCheck={false}
              className={`flex-1 font-mono text-sm px-3 py-2 rounded-lg border bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 ${
                error
                  ? 'border-red-400 focus:ring-red-400'
                  : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
              }`}
            />
            <span className="text-gray-400 text-lg select-none">/</span>
            <span className="font-mono text-sm text-blue-500 w-8">{flags}</span>
          </div>
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        {/* Flags */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm text-gray-500">Flags:</span>
          {FLAG_OPTIONS.map(({ flag, label, title }) => (
            <button
              key={flag}
              title={title}
              onClick={() => toggleFlag(flag)}
              className={`px-3 py-1 rounded-full text-sm font-mono border transition-colors ${
                flags.includes(flag)
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-blue-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>        {/* Test string */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Test String
          </label>
          <textarea
            value={testStr}
            onChange={e => setTestStr(e.target.value)}
            rows={5}
            placeholder="Paste your test string here..."
            spellCheck={false}
            className="w-full font-mono text-sm px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
          />
        </div>

        {/* Highlighted result */}
        {testStr && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Match Preview
              </label>
              <span className={`text-xs font-medium ${matches.length ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                {matchSummary}
              </span>
            </div>
            <div className="font-mono text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 min-h-[60px]">
              <HighlightedText text={testStr} matches={matches} />
            </div>
          </div>
        )}

        {/* Match details */}
        {matches.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Match Details
            </label>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {matches.map((m, i) => (
                <div key={i} className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-blue-600 dark:text-blue-400">Match {i + 1}</span>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>index {m.index}</span>
                      <span>·</span>
                      <span>len {m.length}</span>
                      <CopyButton text={m.value} />
                    </div>
                  </div>
                  <code className="block bg-gray-50 dark:bg-gray-900 rounded px-2 py-1 text-yellow-700 dark:text-yellow-300 break-all">
                    {m.value}
                  </code>
                  {m.captures.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {m.captures.map((cap, ci) => (
                        <div key={ci} className="flex gap-2 text-xs">
                          <span className="text-gray-400 shrink-0">Group {ci + 1}:</span>
                          <code className="text-purple-600 dark:text-purple-400 break-all">
                            {cap ?? 'undefined'}
                          </code>
                        </div>
                      ))}
                    </div>
                  )}
                  {m.groups && Object.keys(m.groups).length > 0 && (
                    <div className="mt-2 space-y-1">
                      {Object.entries(m.groups).map(([name, val]) => (
                        <div key={name} className="flex gap-2 text-xs">
                          <span className="text-gray-400 shrink-0">?&lt;{name}&gt;:</span>
                          <code className="text-green-600 dark:text-green-400 break-all">{val}</code>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}