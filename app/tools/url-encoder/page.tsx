'use client'

import { useState, useCallback } from 'react'
import ToolLayout from '@/components/ToolLayout'
import CopyButton from '@/components/CopyButton'
import { encodeURL, decodeURL } from '@/lib/url-utils'

type Mode = 'encode' | 'decode'

export default function URLEncoderPage() {
  const [mode, setMode] = useState<Mode>('encode')
  const [input, setInput] = useState('')

  const output = useCallback(() => {
    if (!input) return ''
    return mode === 'encode' ? encodeURL(input) : decodeURL(input)
  }, [input, mode])()

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode)
    setInput('')
  }

  return (
    <ToolLayout
      title="URL Encoder / Decoder"
      description="Encode or decode URL components instantly"
    >
      <div className="space-y-4">
        {/* Mode Tabs */}
        <div className="flex border border-gray-200 rounded-lg overflow-hidden w-fit">
          {(['encode', 'decode'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => handleModeChange(m)}
              className={`px-5 py-2 text-sm font-medium capitalize transition-colors ${
                mode === m
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {mode === 'encode' ? 'Plain Text / URL' : 'Encoded URL'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === 'encode'
                ? 'e.g. https://example.com/path?q=hello world'
                : 'e.g. https%3A%2F%2Fexample.com%2Fpath%3Fq%3Dhello%20world'
            }
            rows={5}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
          />
        </div>

        {/* Output */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700">
              {mode === 'encode' ? 'Encoded Output' : 'Decoded Output'}
            </label>
            {output && <CopyButton text={output} />}
          </div>
          <textarea
            readOnly
            value={output}
            rows={5}
            placeholder="Output will appear here..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-mono resize-y focus:outline-none"
          />
        </div>
      </div>
    </ToolLayout>
  )
}