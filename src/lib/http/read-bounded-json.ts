export type BoundedJsonResult =
  | { kind: 'invalid' }
  | { kind: 'ok'; value: unknown }
  | { kind: 'too-large' }

export async function readBoundedJson(request: Request, maxBytes: number): Promise<BoundedJsonResult> {
  if (!request.body) return { kind: 'invalid' }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > maxBytes) {
        await reader.cancel()
        return { kind: 'too-large' }
      }
      chunks.push(value)
    }
  } catch {
    return { kind: 'invalid' }
  }

  if (totalBytes === 0) return { kind: 'invalid' }

  const body = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }

  try {
    return { kind: 'ok', value: JSON.parse(new TextDecoder().decode(body)) as unknown }
  } catch {
    return { kind: 'invalid' }
  }
}
