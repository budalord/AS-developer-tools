'use client'

import { useState, useCallback } from 'react'
import CopyButton from '@/components/CopyButton'
import { formatJSON, minifyJSON } from '@/lib/json-utils'

type IndentOption = 2 | 4 | 'tab'

const INDENT_LABELS: Record<IndentOption, string> = {
  2: '2 空格',
  4: '4 空格',
  tab: 'Tab',
}

export default function JsonFormatterPage() {
  const [input, setInput] = useState('')
  const [indent, setIndent] = useState<IndentOption>(2)
  const [minify, setMinify] = useState(false)
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const process = useCallback(
    (value: string, ind: IndentOption, isMinify: boolean) => {
      if (!value.trim()) {
        setOutput('')
        setError(null)
        return
      }
      if (isMinify) {
        const { result, error: err } = minifyJSON(value)
        setOutput(result)
        setError(err)
      } else {
        const indentVal = ind === 'tab' ? '\t' : ind
        const { result, error: err } = formatJSON(value, indentVal)
        setOutput(result)
        setError(err)
      }
    },
    []
  )

  const handleInput = (value: string) => {
    setInput(value)
    process(value, indent, minify)
  }

  const handleIndent = (val: IndentOption) => {
    setIndent(val)
    process(input, val, minify)
  }

  const handleMinify = (val: boolean) => {
    setMinify(val)
    process(input, indent, val)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">JSON Formatter</h1>
        <p className="text-gray-400 mb-6 text-sm">格式化、压缩、校验 JSON 数据</p>

        {/* 工具栏 */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">缩进：</span>
            {(['2', '4', 'tab'] as const).map((opt) => {
              const key = opt === 'tab' ? 'tab' : (Number(opt) as 2 | 4)
              return (
                <button
                  key={opt}
                  onClick={() => handleIndent(key)}
                  disabled={minify}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    indent === key && !minify
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40'
                  }`}
                >
                  {INDENT_LABELS[key]}
                </button>
              )
            })}
          </div>

          <button
            onClick={() => handleMinify(!minify)}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              minify ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {minify ? '✓ 压缩模式' : '压缩模式'}
          </button>
        </div>        {/* 编辑区 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 输入 */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">输入</label>
              <button
                onClick={() => handleInput('')}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                清空
              </button>
            </div>
            <textarea
              value={input}
              onChange={(e) => handleInput(e.target.value)}
              placeholder='粘贴 JSON 数据，例如 {"key": "value"}'
              className="w-full h-[480px] bg-gray-900 border border-gray-700 rounded-lg p-4 font-mono text-sm resize-none focus:outline-none focus:border-blue-500 placeholder-gray-600"
              spellCheck={false}
            />
          </div>

          {/* 输出 */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">输出</label>
              {output && !error && <CopyButton text={output} />}
            </div>

            {error ? (
              <div className="w-full h-[480px] bg-gray-900 border border-red-700 rounded-lg p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-red-400">
                  <span className="text-lg">✗</span>
                  <span className="text-sm font-medium">JSON 解析错误</span>
                </div>
                <p className="text-red-300 text-sm font-mono break-all">{error}</p>
              </div>
            ) : (
              <textarea
                value={output}
                readOnly
                placeholder="格式化结果将显示在这里"
                className="w-full h-[480px] bg-gray-900 border border-gray-700 rounded-lg p-4 font-mono text-sm resize-none focus:outline-none placeholder-gray-600"
                spellCheck={false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}