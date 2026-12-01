// Minimal ZIP reader: reads only the central directory and the entries we ask
// for, via Blob.slice, so a multi-GB "export everything" archive never loads
// into memory. Supports stored and deflated entries, and ZIP64 sizes/offsets.

export interface ZipEntry {
  name: string
  method: number
  compressedSize: number
  offset: number
}

const EOCD = 0x06054b50
const EOCD64_LOCATOR = 0x07064b50
const CENTRAL = 0x02014b50
const MAX32 = 0xffffffff

async function view(blob: Blob, start: number, end: number): Promise<DataView> {
  return new DataView(await blob.slice(start, end).arrayBuffer())
}

export async function listZip(file: Blob): Promise<ZipEntry[]> {
  // EOCD is 22 bytes plus an optional comment of up to 65535 bytes.
  const tailStart = Math.max(0, file.size - 22 - 0xffff)
  const tail = await view(file, tailStart, file.size)
  let pos = -1
  for (let i = tail.byteLength - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) === EOCD) {
      pos = i
      break
    }
  }
  if (pos < 0) throw new Error('not a zip file')

  let count = tail.getUint16(pos + 10, true)
  let cdSize = tail.getUint32(pos + 12, true)
  let cdOffset = tail.getUint32(pos + 16, true)

  if (count === 0xffff || cdSize === MAX32 || cdOffset === MAX32) {
    const loc = pos - 20
    if (loc < 0 || tail.getUint32(loc, true) !== EOCD64_LOCATOR) throw new Error('broken zip64 archive')
    const eocd64At = Number(tail.getBigUint64(loc + 8, true))
    const e = await view(file, eocd64At, eocd64At + 56)
    count = Number(e.getBigUint64(32, true))
    cdSize = Number(e.getBigUint64(40, true))
    cdOffset = Number(e.getBigUint64(48, true))
  }

  const cd = await view(file, cdOffset, cdOffset + cdSize)
  const decoder = new TextDecoder()
  const entries: ZipEntry[] = []
  let p = 0
  for (let n = 0; n < count && cd.getUint32(p, true) === CENTRAL; n++) {
    const method = cd.getUint16(p + 10, true)
    let compressedSize = cd.getUint32(p + 20, true)
    const uncompressedSize = cd.getUint32(p + 24, true)
    const nameLen = cd.getUint16(p + 28, true)
    const extraLen = cd.getUint16(p + 30, true)
    const commentLen = cd.getUint16(p + 32, true)
    let offset = cd.getUint32(p + 42, true)
    const name = decoder.decode(new Uint8Array(cd.buffer, cd.byteOffset + p + 46, nameLen))

    // ZIP64 extra field: only the fields that overflowed are present, in this order.
    let x = p + 46 + nameLen
    const xEnd = x + extraLen
    while (x + 4 <= xEnd) {
      const id = cd.getUint16(x, true)
      const size = cd.getUint16(x + 2, true)
      if (id === 0x0001) {
        let f = x + 4
        if (uncompressedSize === MAX32) f += 8
        if (compressedSize === MAX32) {
          compressedSize = Number(cd.getBigUint64(f, true))
          f += 8
        }
        if (offset === MAX32) offset = Number(cd.getBigUint64(f, true))
      }
      x += 4 + size
    }

    entries.push({ name, method, compressedSize, offset })
    p = xEnd + commentLen
  }
  return entries
}

export async function readEntry(file: Blob, entry: ZipEntry): Promise<string> {
  const local = await view(file, entry.offset, entry.offset + 30)
  const start = entry.offset + 30 + local.getUint16(26, true) + local.getUint16(28, true)
  const data = file.slice(start, start + entry.compressedSize)
  if (entry.method === 0) return data.text()
  if (entry.method !== 8) throw new Error(`unsupported compression in ${entry.name}`)
  const stream = data.stream().pipeThrough(new DecompressionStream('deflate-raw'))
  return new Response(stream).text()
}
