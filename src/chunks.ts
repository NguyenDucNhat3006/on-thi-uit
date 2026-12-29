// Split by encoded bytes, keeping every UTF-8 code point intact across boundaries.
const encoder = new TextEncoder()
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true })
export function splitText(text: string, bytesPerPart: number): string[] {
  const bytes = encoder.encode(text)
  if (bytes.byteLength <= bytesPerPart) return [text]
  if (bytesPerPart < 4) throw new Error('invalid chunk size')
  const result: string[] = []
  let i = 0
  while (i < bytes.length) {
    let end = Math.min(i + bytesPerPart, bytes.length)
    while (end < bytes.length && (bytes[end] & 0xc0) === 0x80) end--
    result.push(decoder.decode(bytes.subarray(i, end)))
    i = end
  }
  return result
}
export async function fingerprint(text: string) {
  const hash = await crypto.subtle.digest('SHA-256', encoder.encode(text))
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('')
}
