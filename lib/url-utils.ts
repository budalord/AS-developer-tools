export function encodeURL(input: string): string {
  try {
    return encodeURIComponent(input)
  } catch {
    return input
  }
}

export function decodeURL(input: string): string {
  try {
    return decodeURIComponent(input)
  } catch {
    return input
  }
}