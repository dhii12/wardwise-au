/**
 * Zero-dependency nearest-neighbour pixel-art PNG generator for WardWise AU.
 * Generates crisp iOS AppIcon, iOS Splash Screen, Android mipmap icons/splash,
 * and PWA PNG icons from the original 16x16 PixelNurseHeart sprite (with teal
 * nurse-cap emblem to avoid Geneva Conventions Red Cross emblem restrictions).
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const ROOT = process.cwd()

// 16x16 PixelNurseHeart sprite rectangles (identical to public/icon.svg)
const SPRITE_RECTS = [
  // Nurse cap (teal emblem)
  [4, 1, 8, 1, '#1e293b'],
  [3, 2, 1, 3, '#1e293b'],
  [12, 2, 1, 3, '#1e293b'],
  [4, 2, 8, 3, '#ffffff'],
  [7, 2, 2, 3, '#0d9488'],
  [6, 3, 4, 1, '#0d9488'],
  // Heart outline
  [3, 5, 3, 1, '#1e293b'],
  [10, 5, 3, 1, '#1e293b'],
  [6, 6, 4, 1, '#1e293b'],
  [2, 6, 1, 4, '#1e293b'],
  [13, 6, 1, 4, '#1e293b'],
  [3, 10, 1, 1, '#1e293b'],
  [12, 10, 1, 1, '#1e293b'],
  [4, 11, 1, 1, '#1e293b'],
  [11, 11, 1, 1, '#1e293b'],
  [5, 12, 1, 1, '#1e293b'],
  [10, 12, 1, 1, '#1e293b'],
  [6, 13, 1, 1, '#1e293b'],
  [9, 13, 1, 1, '#1e293b'],
  [7, 14, 2, 1, '#1e293b'],
  // Heart body
  [3, 6, 3, 4, '#fb7185'],
  [10, 6, 3, 4, '#fb7185'],
  [6, 7, 4, 6, '#fb7185'],
  [4, 10, 8, 1, '#fb7185'],
  [5, 11, 6, 1, '#f43f5e'],
  [6, 12, 4, 1, '#f43f5e'],
  [7, 13, 2, 1, '#e11d48'],
  // Highlight, eyes, smile & blush
  [4, 7, 1, 1, '#ffe4e6'],
  [5, 9, 1, 1, '#1e293b'],
  [10, 9, 1, 1, '#1e293b'],
  [7, 10, 2, 1, '#881337'],
  [4, 10, 1, 1, '#fda4af'],
  [11, 10, 1, 1, '#fda4af'],
]

function hexToRgba(hex) {
  const clean = hex.replace('#', '')
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
    255,
  ]
}

// Build 16x16 RGBA grid (null = transparent)
const SPRITE_GRID = Array.from({ length: 16 }, () => Array(16).fill(null))
for (const [x, y, w, h, hex] of SPRITE_RECTS) {
  const rgba = hexToRgba(hex)
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      SPRITE_GRID[y + dy][x + dx] = rgba
    }
  }
}

// Minimal CRC32 for PNG chunks
const CRC_TABLE = new Uint32Array(256)
for (let n = 0; n < 256; n++) {
  let c = n
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  }
  CRC_TABLE[n] = c >>> 0
}

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([typeBuf, data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([len, body, crc])
}

/**
 * Renders an opaque or transparent PNG with crisp nearest-neighbour pixel art.
 * Apple App Store requires OPAQUE RGB PNGs (no alpha channel) for App Icons.
 */
function renderIconPng({ width, height, bgHex, spriteFraction = 0.72, opaque = true, withDots = false }) {
  const channels = opaque ? 3 : 4
  const bg = bgHex ? hexToRgba(bgHex) : [0, 0, 0, 0]
  const dot = hexToRgba('#e7dfd2')

  const spritePx = Math.max(16, Math.floor(Math.min(width, height) * spriteFraction / 16) * 16)
  const cell = spritePx / 16
  const ox = Math.floor((width - spritePx) / 2)
  const oy = Math.floor((height - spritePx) / 2)
  const dotSpacing = Math.max(24, Math.round(Math.min(width, height) / 36))
  const dotRadius = Math.max(1, Math.round(dotSpacing * 0.07))

  const raw = Buffer.alloc((width * channels + 1) * height)

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * channels + 1)
    raw[rowStart] = 0 // filter type 0 (None)
    const sy = Math.floor((y - oy) / cell)
    const inY = y >= oy && y < oy + spritePx && sy >= 0 && sy < 16

    for (let x = 0; x < width; x++) {
      let pixel = bg
      if (withDots) {
        const dx = (x % dotSpacing) - dotSpacing / 2
        const dy = (y % dotSpacing) - dotSpacing / 2
        if (dx * dx + dy * dy <= dotRadius * dotRadius) {
          pixel = dot
        }
      }
      if (inY && x >= ox && x < ox + spritePx) {
        const sx = Math.floor((x - ox) / cell)
        const spriteColor = SPRITE_GRID[sy]?.[sx]
        if (spriteColor) {
          pixel = spriteColor
        }
      }

      const idx = rowStart + 1 + x * channels
      raw[idx] = pixel[0]
      raw[idx + 1] = pixel[1]
      raw[idx + 2] = pixel[2]
      if (!opaque) raw[idx + 3] = pixel[3]
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = opaque ? 2 : 6 // 2 = RGB (opaque), 6 = RGBA
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  const idat = zlib.deflateSync(raw, { level: 9 })
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

function writeIfDirOrEnsure(relPath, buf, alwaysCreate = false) {
  const full = path.join(ROOT, relPath)
  const dir = path.dirname(full)
  if (!fs.existsSync(dir)) {
    if (!alwaysCreate) return false
    fs.mkdirSync(dir, { recursive: true })
  }
  fs.writeFileSync(full, buf)
  return true
}

let written = 0

// 1. PWA / Web PNG icons
const pwa180 = renderIconPng({ width: 180, height: 180, bgHex: '#fff7ed', spriteFraction: 0.78, opaque: true })
const pwa512 = renderIconPng({ width: 512, height: 512, bgHex: '#fff7ed', spriteFraction: 0.78, opaque: true })
writeIfDirOrEnsure('public/apple-touch-icon.png', pwa180, true)
writeIfDirOrEnsure('public/icon-512.png', pwa512, true)
written += 2

// 2. iOS App Store 1024x1024 opaque AppIcon + 2732x2732 Splash Screens
const iosAppIcon = renderIconPng({ width: 1024, height: 1024, bgHex: '#fff7ed', spriteFraction: 0.76, opaque: true })
const iosIconPaths = [
  'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png',
]
for (const p of iosIconPaths) {
  if (writeIfDirOrEnsure(p, iosAppIcon)) written++
}

const iosSplash = renderIconPng({
  width: 2732,
  height: 2732,
  bgHex: '#fbf8f3',
  spriteFraction: 0.16,
  opaque: true,
  withDots: true,
})
const iosSplashPaths = [
  'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732.png',
  'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-1.png',
  'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-2.png',
]
for (const p of iosSplashPaths) {
  if (writeIfDirOrEnsure(p, iosSplash)) written++
}

// 3. Android Launcher Icons + Adaptive Foregrounds + Splash
const androidMipmaps = [
  ['mipmap-mdpi', 48, 108],
  ['mipmap-hdpi', 72, 162],
  ['mipmap-xhdpi', 96, 216],
  ['mipmap-xxhdpi', 144, 324],
  ['mipmap-xxxhdpi', 192, 432],
]

for (const [dir, legacySize, fgSize] of androidMipmaps) {
  const base = `android/app/src/main/res/${dir}`
  if (!fs.existsSync(path.join(ROOT, base))) continue
  const legacy = renderIconPng({ width: legacySize, height: legacySize, bgHex: '#fff7ed', spriteFraction: 0.76, opaque: true })
  const fg = renderIconPng({ width: fgSize, height: fgSize, bgHex: null, spriteFraction: 0.56, opaque: false })
  writeIfDirOrEnsure(`${base}/ic_launcher.png`, legacy)
  writeIfDirOrEnsure(`${base}/ic_launcher_round.png`, legacy)
  writeIfDirOrEnsure(`${base}/ic_launcher_foreground.png`, fg)
  written += 3
}

const androidSplashTargets = [
  ['drawable/splash.png', 480, 800],
  ['drawable-port-mdpi/splash.png', 320, 480],
  ['drawable-port-hdpi/splash.png', 480, 800],
  ['drawable-port-xhdpi/splash.png', 720, 1280],
  ['drawable-port-xxhdpi/splash.png', 960, 1600],
  ['drawable-port-xxxhdpi/splash.png', 1280, 1920],
  ['drawable-land-mdpi/splash.png', 480, 320],
  ['drawable-land-hdpi/splash.png', 800, 480],
  ['drawable-land-xhdpi/splash.png', 1280, 720],
  ['drawable-land-xxhdpi/splash.png', 1600, 960],
  ['drawable-land-xxxhdpi/splash.png', 1920, 1280],
]
for (const [rel, w, h] of androidSplashTargets) {
  const fullRel = `android/app/src/main/res/${rel}`
  if (fs.existsSync(path.dirname(path.join(ROOT, fullRel)))) {
    const buf = renderIconPng({ width: w, height: h, bgHex: '#fbf8f3', spriteFraction: 0.28, opaque: true, withDots: true })
    writeIfDirOrEnsure(fullRel, buf)
    written++
  }
}

console.log(`Generated ${written} crisp pixel-art mobile & PWA asset files.`)
