'use client'

import { useState, useEffect } from 'react'
import ToolLayout from '@/components/ToolLayout'
import CopyButton from '@/components/CopyButton'
import { timestampToDate, dateToTimestamp, formatDate, formatLocalDate } from '@/lib/timestamp-utils'

export default function TimestampPage() {
  const [now, setNow] = useState<Date>(new Date())
  const [tsInput, setTsInput] = useState('')
  const [tsMode, setTsMode] = useState<'s' | 'ms'>('s')
  const [tsResult, setTsResult] = useState('')
  const [dateInput, setDateInput] = useState('')
  const [dateResult, setDateResult] = useState({ s: '', ms: '' })
  const [tsError, setTsError] = useState('')
  const [dateError, setDateError] = useState('')

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  function handleTsConvert() {
    setTsError('')
    const n = Number(tsInput.trim())
    if (!tsInput.trim() || isNaN(n)) {
      setTsError('请输入有效的数字时间戳')
      return
    }
    const date = timestampToDate(n, tsMode === 'ms')
    if (isNaN(date.getTime())) {
      setTsError('时间戳超出范围')
      return
    }
    setTsResult(`UTC: ${formatDate(date)}\n本地: ${formatLocalDate(date)}`)
  }

  function handleDateConvert() {
    setDateError('')
    const d = new Date(dateInput.trim())
    if (!dateInput.trim() || isNaN(d.getTime())) {
      setDateError('请输入有效的日期，如 2024-01-01 00:00:00')
      return
    }
    setDateResult({
      s: String(dateToTimestamp(d, false)),
      ms: String(dateToTimestamp(d, true)),
    })
  }

  const currentS = String(dateToTimestamp(now, false))
  const currentMs = String(dateToTimestamp(now, true))

  return (
    <ToolLayout
      title="Unix 时间戳转换"
      description="Unix 时间戳与人类可读日期互转，支持秒/毫秒"
    >
      {/* 当前时间戳 */}
      <section className="mb-8 p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">当前时间戳（每秒刷新）</h2>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="w-16 text-xs text-gray-400">秒</span>
            <code className="flex-1 font-mono text-lg">{currentS}</code>
            <CopyButton text={currentS} />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-16 text-xs text-gray-400">毫秒</span>
            <code className="flex-1 font-mono text-lg">{currentMs}</code>
            <CopyButton text={currentMs} />
          </div>
          <div className="text-xs text-gray-400 mt-1">
            本地时间：{formatLocalDate(now)}
          </div>
        </div>
      </section>      {/* 时间戳 → 日期 */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-gray-500 mb-3">时间戳 → 日期</h2>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={tsInput}
            onChange={e => setTsInput(e.target.value)}
            placeholder="输入时间戳，如 1700000000"
            className="flex-1 px-3 py-2 border rounded-md font-mono text-sm dark:bg-gray-800 dark:border-gray-600"
            onKeyDown={e => e.key === 'Enter' && handleTsConvert()}
          />
          <select
            value={tsMode}
            onChange={e => setTsMode(e.target.value as 's' | 'ms')}
            className="px-3 py-2 border rounded-md text-sm dark:bg-gray-800 dark:border-gray-600"
          >
            <option value="s">秒</option>
            <option value="ms">毫秒</option>
          </select>
          <button
            onClick={handleTsConvert}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            转换
          </button>
        </div>
        {tsError && <p className="text-red-500 text-xs mb-2">{tsError}</p>}
        {tsResult && (
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
            <pre className="flex-1 font-mono text-sm whitespace-pre-wrap">{tsResult}</pre>
            <CopyButton text={tsResult} />
          </div>
        )}
      </section>

      {/* 日期 → 时间戳 */}
      <section>
        <h2 className="text-sm font-semibold text-gray-500 mb-3">日期 → 时间戳</h2>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={dateInput}
            onChange={e => setDateInput(e.target.value)}
            placeholder="如 2024-01-01 00:00:00 或 ISO 格式"
            className="flex-1 px-3 py-2 border rounded-md font-mono text-sm dark:bg-gray-800 dark:border-gray-600"
            onKeyDown={e => e.key === 'Enter' && handleDateConvert()}
          />
          <button
            onClick={handleDateConvert}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            转换
          </button>
        </div>
        {dateError && <p className="text-red-500 text-xs mb-2">{dateError}</p>}
        {(dateResult.s || dateResult.ms) && (
          <div className="space-y-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
            <div className="flex items-center gap-3">
              <span className="w-16 text-xs text-gray-400">秒</span>
              <code className="flex-1 font-mono">{dateResult.s}</code>
              <CopyButton text={dateResult.s} />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 text-xs text-gray-400">毫秒</span>
              <code className="flex-1 font-mono">{dateResult.ms}</code>
              <CopyButton text={dateResult.ms} />
            </div>
          </div>
        )}
      </section>
    </ToolLayout>
  )
}