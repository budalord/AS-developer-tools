export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((b) => (binary += String.fromCharCode(b)))
  return btoa(binary)
}

export function decodeBase64(encoded: string): { result: string; error: string | null } {
  try {
    const binary = atob(encoded.trim())
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return { result: new TextDecoder().decode(bytes), error: null }
  } catch (e) {
    return { result: '', error: e instanceof Error ? e.message : '无效的 Base64 字符串' }
  }
}