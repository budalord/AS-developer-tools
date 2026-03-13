'use client'

import { useState } from 'react'
import CopyButton from '@/components/CopyButton'
import ToolLayout from '@/components/ToolLayout'
import { encodeBase64, decodeBase64 } from '@/lib/base64-utils'

type Mode = 'encode' | 'decode'

export default function Base64Page() {
  const [mode, setMode] = useState<Mode>('encode')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleInput(value: string) {
    setInput(value)
    setError(null)
    if (!value.trim()) {
      setOutput('')
      return
    }
    if (mode === 'encode') {
      setOutput(encodeBase64(value))
    } else {
      const { result, error: err } = decodeBase64(value)
      setError(err)
      setOutput(result)
    }
  }

  function handleModeSwitch(next: Mode) {
    setMode(next)
    setInput('')
    setOutput('')
    setError(null)
  }

  return (
    <ToolLayout
      title="Base64 编码 / 解码"
      description="支持 Unicode 的 Base64 在线工具，实时转换"
    >
      <div className="flex gap-2 mb-6">
        {(['encode', 'decode'] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => handleModeSwitch(m)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === m
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {m === 'encode' ? '编码' : '解码'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {mode === 'encode' ? '原始文本' : 'Base64 字符串'}
          </label>
          <textarea
            value={input}
            onChange={(e) => handleInput(e.target.value)}
            placeholder={mode === 'encode' ? '输入要编码的文本…' : '输入要解码的 Base64…'}
            className="h-48 resize-none rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {mode === 'encode' ? 'Base64 结果' : '解码结果'}
            </label>
            {output && !error && <CopyButton text={output} />}
          </div>
          <textarea
            readOnly
            value={error ? '' : output}
            placeholder="结果将显示在这里…"
            className="h-48 resize-none rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 p-3 text-sm font-mono focus:outline-none"
          />
          {error && (
            <p className="text-sm text-red-500 dark:text-red-400">⚠ {error}</p>
          )}
        </div>
      </div>
    </ToolLayout>
  )
}