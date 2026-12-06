import { randomUUID } from 'node:crypto'

import { MAX_CV_BYTES } from './application'

const PDF_MIME = 'application/pdf'
const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
const CENTRAL_DIRECTORY_SIGNATURE = 0x02014b50
const END_OF_DIRECTORY_SIGNATURE = 0x06054b50

export class CvValidationError extends Error {
  constructor() {
    super('The CV must be a valid PDF or DOCX file no larger than 3 MB.')
    this.name = 'CvValidationError'
  }
}

export type ValidatedCv = {
  content: Buffer
  contentType: typeof PDF_MIME | typeof DOCX_MIME
  filename: string
}

function hasPdfSignature(content: Buffer) {
  if (content.length < 10 || content.subarray(0, 5).toString('ascii') !== '%PDF-') return false
  return content.subarray(Math.max(0, content.length - 2048)).includes(Buffer.from('%%EOF'))
}

function findEndOfCentralDirectory(content: Buffer) {
  const minimum = Math.max(0, content.length - 65_557)
  for (let offset = content.length - 22; offset >= minimum; offset -= 1) {
    if (content.readUInt32LE(offset) === END_OF_DIRECTORY_SIGNATURE) return offset
  }
  return -1
}

function hasDocxSignature(content: Buffer) {
  if (content.length < 22 || content.readUInt32LE(0) !== 0x04034b50) return false
  const endOffset = findEndOfCentralDirectory(content)
  if (endOffset < 0) return false

  const entryCount = content.readUInt16LE(endOffset + 10)
  const directorySize = content.readUInt32LE(endOffset + 12)
  const directoryOffset = content.readUInt32LE(endOffset + 16)
  if (
    entryCount === 0xffff ||
    directorySize === 0xffffffff ||
    directoryOffset === 0xffffffff ||
    directoryOffset + directorySize > endOffset
  ) {
    return false
  }

  const entries = new Set<string>()
  let offset = directoryOffset
  for (let index = 0; index < entryCount; index += 1) {
    if (offset + 46 > content.length || content.readUInt32LE(offset) !== CENTRAL_DIRECTORY_SIGNATURE) {
      return false
    }
    const flags = content.readUInt16LE(offset + 8)
    const nameLength = content.readUInt16LE(offset + 28)
    const extraLength = content.readUInt16LE(offset + 30)
    const commentLength = content.readUInt16LE(offset + 32)
    const nextOffset = offset + 46 + nameLength + extraLength + commentLength
    if ((flags & 0x1) !== 0 || nextOffset > content.length) return false

    const name = content.subarray(offset + 46, offset + 46 + nameLength).toString('utf8')
    if (!name || name.includes('\\') || name.split('/').includes('..')) return false
    entries.add(name)
    offset = nextOffset
  }

  return (
    entries.has('[Content_Types].xml') &&
    entries.has('_rels/.rels') &&
    entries.has('word/document.xml') &&
    !entries.has('word/vbaProject.bin')
  )
}

export async function validateCv(file: File): Promise<ValidatedCv> {
  if (file.size === 0 || file.size > MAX_CV_BYTES) throw new CvValidationError()

  const extension = file.name.toLowerCase().match(/\.(pdf|docx)$/)?.[1]
  const content = Buffer.from(await file.arrayBuffer())
  const isPdf = extension === 'pdf' && file.type.toLowerCase() === PDF_MIME && hasPdfSignature(content)
  const isDocx =
    extension === 'docx' && file.type.toLowerCase() === DOCX_MIME && hasDocxSignature(content)

  if (!isPdf && !isDocx) throw new CvValidationError()

  return {
    content,
    contentType: isPdf ? PDF_MIME : DOCX_MIME,
    filename: `codedway-cv-${randomUUID()}.${isPdf ? 'pdf' : 'docx'}`,
  }
}
