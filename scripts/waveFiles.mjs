import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export const targetRate = 32000

const readSample = (view, offset, bits, isFloat) => {
  if (isFloat) return view.getFloat32(offset, true)
  if (bits === 16) return view.getInt16(offset, true) / 2 ** 15
  if (bits === 24) return ((view.getInt8(offset + 2) << 16) | view.getUint16(offset, true)) / 2 ** 23
  return view.getInt32(offset, true) / 2 ** 31
}

export const readRecording = (file) => {
  const bytes = readFileSync(file)
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (bytes.toString('latin1', 0, 4) !== 'RIFF') throw new Error(`${file} is not a WAV file`)
  let format
  for (let offset = 12; offset + 8 <= bytes.length; ) {
    const kind = bytes.toString('latin1', offset, offset + 4)
    const size = Math.min(view.getUint32(offset + 4, true), bytes.length - offset - 8)
    const body = offset + 8
    if (kind === 'fmt ') {
      const tag = view.getUint16(body, true)
      format = { channels: view.getUint16(body + 2, true), rate: view.getUint32(body + 4, true), bits: view.getUint16(body + 14, true), isFloat: (tag === 0xfffe ? view.getUint16(body + 24, true) : tag) === 3 }
    }
    if (kind === 'data') {
      const bytesPerSample = format.bits / 8
      const bytesPerFrame = bytesPerSample * format.channels
      const mono = new Float64Array(Math.floor(size / bytesPerFrame))
      for (let frame = 0; frame < mono.length; frame++) {
        for (let channel = 0; channel < format.channels; channel++) mono[frame] += readSample(view, body + frame * bytesPerFrame + channel * bytesPerSample, format.bits, format.isFloat) / format.channels
      }
      return { samples: mono, rate: format.rate }
    }
    offset = body + size + (size % 2)
  }
  throw new Error(`${file} holds no audio`)
}

export const writeRecording = (file, samples) => {
  const bytes = Buffer.alloc(44 + samples.length * 2)
  bytes.write('RIFF', 0, 'latin1')
  bytes.writeUInt32LE(36 + samples.length * 2, 4)
  bytes.write('WAVEfmt ', 8, 'latin1')
  bytes.writeUInt32LE(16, 16)
  bytes.writeUInt16LE(1, 20)
  bytes.writeUInt16LE(1, 22)
  bytes.writeUInt32LE(targetRate, 24)
  bytes.writeUInt32LE(targetRate * 2, 28)
  bytes.writeUInt16LE(2, 32)
  bytes.writeUInt16LE(16, 34)
  bytes.write('data', 36, 'latin1')
  bytes.writeUInt32LE(samples.length * 2, 40)
  samples.forEach((sample, index) => bytes.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample)) * 32767), 44 + index * 2))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, bytes)
  return bytes.length
}
