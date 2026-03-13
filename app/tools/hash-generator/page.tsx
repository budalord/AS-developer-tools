'use client'

import { useState, useRef, useCallback } from 'react'
import ToolLayout from '@/components/ToolLayout'
import CopyButton from '@/components/CopyButton'

type HashAlgorithm = 'SHA-1' | 'SHA-256' | 'SHA-512'

const ALGORITHMS: HashAlgorithm[] = ['SHA-1', 'SHA-256', 'SHA-512']

async function computeHash(algorithm: HashAlgorithm, data: ArrayBuffer): Promise<string> {
  const hashBuffer = await crypto.subtle.digest(algorithm, data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

export default function HashGeneratorPage() {
  const [inputText, setInputText] = useState('')
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>('SHA-256')
  const [textHash, setTextHash] = useState('')
  const [fileHash, setFileHash] = useState('')
  const [fileName, setFileName] = useState('')
  const [fileProgress, setFileProgress] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleTextHash = useCallback(async () => {
    setError('')
    if (!inputText.trim()) {
      setTextHash('')
      return
    }
    try {
      const encoder = new TextEncoder()
      const data = encoder.encode(inputText)
      const hash = await computeHash(algorithm, data.buffer)
      setTextHash(hash)
    } catch {
      setError('哈希计算失败，请检查浏览器是否支持 Web Crypto API')
    }
  }, [inputText, algorithm])

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setFileHash('')
    setFileName(file.name)
    setFileProgress(true)
    try {
      const buffer = await file.arrayBuffer()
      const hash = await computeHash(algorithm, buffer)
      setFileHash(hash)
    } catch {
      setError('文件读取或哈希计算失败')
    } finally {
      setFileProgress(false)
    }
  }, [algorithm])

  const handleAlgorithmChange = (algo: HashAlgorithm) => {
    setAlgorithm(algo)
    setTextHash('')
    setFileHash('')
    setError('')
  }

  return (
    <ToolLayout
      title="Hash Generator"
      description="使用 Web Crypto API 在浏览器本地生成 SHA-1 / SHA-256 / SHA-512 哈希，支持文本和文件，数据不上传服务器。"
    >
      <div className="space-y-6">
        {/* Algorithm Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            哈希算法
          </label>
          <div className="flex gap-2">
            {ALGORITHMS.map(algo => (
              <button
                key={algo}
                onClick={() => handleAlgorithmChange(algo)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  algorithm === algo
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {algo}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            文本哈希
          </label>
          <textarea
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="输入要计算哈希的文本..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <button
            onClick={handleTextHash}
            disabled={!inputText.trim()}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            计算哈希
          </button>
        </div>        {/* Text Hash Result */}
        {textHash && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              文本哈希结果 ({algorithm})
            </label>
            <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
              <code className="flex-1 text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
                {textHash}
              </code>
              <CopyButton text={textHash} />
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-700" />

        {/* File Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            文件哈希
          </label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 transition-colors bg-gray-50 dark:bg-gray-800"
          >
            {fileProgress ? (
              <span className="text-sm text-gray-500 dark:text-gray-400">计算中...</span>
            ) : fileName ? (
              <span className="text-sm text-gray-700 dark:text-gray-300 px-4 text-center truncate max-w-full">
                📄 {fileName}
              </span>
            ) : (
              <>
                <span className="text-2xl mb-1">📂</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">点击选择文件</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 mt-1">文件在本地处理，不上传服务器</span>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* File Hash Result */}
        {fileHash && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              文件哈希结果 ({algorithm})
            </label>
            <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
              <code className="flex-1 text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
                {fileHash}
              </code>
              <CopyButton text={fileHash} />
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Info */}
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-600 dark:text-blue-400">
          所有计算均在浏览器本地完成，使用原生 Web Crypto API，数据不会离开你的设备。
        </div>
      </div>
    </ToolLayout>
  )
}