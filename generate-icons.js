import fs from 'node:fs';
import zlib from 'node:zlib';

function createPNG(width, height, colorR, colorG, colorB) {
  // 1. Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // 2. IHDR Chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth: 8
  ihdrData.writeUInt8(6, 9); // color type: 6 (RGBA)
  ihdrData.writeUInt8(0, 10); // compression method: 0
  ihdrData.writeUInt8(0, 11); // filter method: 0
  ihdrData.writeUInt8(0, 12); // interlace method: 0
  const ihdr = makeChunk('IHDR', ihdrData);

  // 3. IDAT Chunk (Raw RGBA scanlines with filter type 0)
  const rowSize = width * 4 + 1;
  const rawData = Buffer.alloc(rowSize * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData.writeUInt8(0, rowOffset); // filter byte

    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * 4;
      const dx = (x - width / 2) / (width / 2);
      const dy = (y - height / 2) / (height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Gold / Cyan shield crest pattern
      if (dist < 0.45 && Math.abs(dx) < 0.35) {
        // Gold emblem center
        rawData.writeUInt8(0xFD, pxOffset);
        rawData.writeUInt8(0xB5, pxOffset + 1);
        rawData.writeUInt8(0x15, pxOffset + 2);
        rawData.writeUInt8(255, pxOffset + 3);
      } else if (dist < 0.75) {
        // Cyan shield boundary
        rawData.writeUInt8(0x00, pxOffset);
        rawData.writeUInt8(0xB0, pxOffset + 1);
        rawData.writeUInt8(0xDA, pxOffset + 2);
        rawData.writeUInt8(255, pxOffset + 3);
      } else {
        // Dark slate base
        rawData.writeUInt8(colorR, pxOffset);
        rawData.writeUInt8(colorG, pxOffset + 1);
        rawData.writeUInt8(colorB, pxOffset + 2);
        rawData.writeUInt8(255, pxOffset + 3);
      }
    }
  }

  const compressed = zlib.deflateSync(rawData);
  const idat = makeChunk('IDAT', compressed);

  // 4. IEND Chunk
  const iend = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

function makeChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(8 + len + 4);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);

  const crcData = chunk.subarray(4, 8 + len);
  const crc = crc32(crcData);
  chunk.writeUInt32BE(crc, 8 + len);
  return chunk;
}

// CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xedb88320 ^ (c >>> 1);
    else c = c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

// Generate icons
fs.writeFileSync('public/icon-192.png', createPNG(192, 192, 0x1D, 0x27, 0x31));
fs.writeFileSync('public/icon-512.png', createPNG(512, 512, 0x1D, 0x27, 0x31));
fs.writeFileSync('public/icon-maskable.png', createPNG(512, 512, 0x1D, 0x27, 0x31));
console.log('Generated PWA icon PNGs in public/');
