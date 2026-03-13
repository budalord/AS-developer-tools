export function formatJSON(
  input: string,
  indent: number | string
): { result: string; error: string | null } {
  try {
    const parsed = JSON.parse(input)
    const result = JSON.stringify(parsed, null, indent)
    return { result, error: null }
  } catch (e) {
    return { result: '', error: (e as Error).message }
  }
}

export function minifyJSON(input: string): { result: string; error: string | null } {
  try {
    const parsed = JSON.parse(input)
    const result = JSON.stringify(parsed)
    return { result, error: null }
  } catch (e) {
    return { result: '', error: (e as Error).message }
  }
}