// Standard Shadowsocks AEAD (aes-256-gcm & aes-128-gcm, SIP004) using native Web Crypto API
// Zero external dependencies — hardware-accelerated on Cloudflare Workers & Pages

export type SsCipher = 'aes-256-gcm' | 'aes-128-gcm';

const SUBKEY_INFO = new TextEncoder().encode('ss-subkey');
const MAX_CHUNK_SIZE = 0x3fff; // 16383 bytes per SIP004 spec
const TAG_LEN = 16;
const NONCE_LEN = 12;

// Minimal RFC 1321 MD5 (used solely for Shadowsocks EVP_BytesToKey password->masterKey derivation)
function md5Bytes(input: Uint8Array): Uint8Array {
  const len = input.length;
  const bitLen = len * 8;
  const padLen = ((56 - ((len + 1) % 64)) + 64) % 64;
  const buf = new Uint8Array(len + 1 + padLen + 8);
  buf.set(input, 0);
  buf[len] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(buf.length - 8, bitLen >>> 0, true);
  dv.setUint32(buf.length - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const s = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) {
    K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  }

  const M = new Uint32Array(16);
  for (let offset = 0; offset < buf.length; offset += 64) {
    for (let j = 0; j < 16; j++) M[j] = dv.getUint32(offset + j * 4, true);
    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;
    for (let i = 0; i < 64; i++) {
      let F: number;
      let g: number;
      if (i < 16) {
        F = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | (~D & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | ~D);
        g = (7 * i) % 16;
      }
      F = (F + A + K[i] + M[g]) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + ((F << s[i]) | (F >>> (32 - s[i])))) >>> 0;
    }
    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }

  const out = new Uint8Array(16);
  const odv = new DataView(out.buffer);
  odv.setUint32(0, a0, true);
  odv.setUint32(4, b0, true);
  odv.setUint32(8, c0, true);
  odv.setUint32(12, d0, true);
  return out;
}

export function evpBytesToKey(password: string, keyLen: 16 | 32): Uint8Array {
  const pw = new TextEncoder().encode(password);
  const k1 = md5Bytes(pw);
  if (keyLen === 16) return k1;
  const combined = new Uint8Array(16 + pw.length);
  combined.set(k1, 0);
  combined.set(pw, 16);
  const k2 = md5Bytes(combined);
  const out = new Uint8Array(32);
  out.set(k1, 0);
  out.set(k2, 16);
  return out;
}

async function deriveSubkey(masterKey: Uint8Array, salt: Uint8Array, bits: 128 | 256): Promise<CryptoKey> {
  const hkdfKey = await crypto.subtle.importKey('raw', masterKey as BufferSource, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-1', salt: salt as BufferSource, info: SUBKEY_INFO as BufferSource },
    hkdfKey,
    { name: 'AES-GCM', length: bits },
    false,
    ['encrypt', 'decrypt']
  );
}

function incrementNonce(nonce: Uint8Array): void {
  for (let i = 0; i < NONCE_LEN; i++) {
    nonce[i] = (nonce[i] + 1) & 0xff;
    if (nonce[i] !== 0) break;
  }
}

export class SsAeadDecoder {
  readonly cipher: SsCipher;
  private keyLen: 16 | 32;
  private masterKey: Uint8Array;
  private subkey: CryptoKey | null = null;
  private nonce = new Uint8Array(NONCE_LEN);
  private buf = new Uint8Array(0);
  private pendingPayloadLen = -1;

  constructor(password: string, cipher: SsCipher = 'aes-256-gcm') {
    this.cipher = cipher;
    this.keyLen = cipher === 'aes-256-gcm' ? 32 : 16;
    this.masterKey = evpBytesToKey(password, this.keyLen);
  }

  async push(chunk: Uint8Array): Promise<Uint8Array> {
    if (chunk.byteLength > 0) {
      const merged = new Uint8Array(this.buf.byteLength + chunk.byteLength);
      merged.set(this.buf, 0);
      merged.set(chunk, this.buf.byteLength);
      this.buf = merged;
    }

    if (!this.subkey) {
      if (this.buf.byteLength < this.keyLen) return new Uint8Array(0);
      const salt = this.buf.subarray(0, this.keyLen);
      this.subkey = await deriveSubkey(this.masterKey, salt, this.keyLen === 32 ? 256 : 128);
      this.buf = this.buf.subarray(this.keyLen);
    }

    const parts: Uint8Array[] = [];
    let totalLen = 0;

    while (true) {
      if (this.pendingPayloadLen < 0) {
        if (this.buf.byteLength < 2 + TAG_LEN) break;
        const encLen = this.buf.subarray(0, 2 + TAG_LEN);
        const decLenBuf = await crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: this.nonce as BufferSource },
          this.subkey,
          encLen as BufferSource
        );
        incrementNonce(this.nonce);
        const lenArr = new Uint8Array(decLenBuf);
        this.pendingPayloadLen = ((lenArr[0] << 8) | lenArr[1]) & 0x3fff;
        this.buf = this.buf.subarray(2 + TAG_LEN);
      }

      const need = this.pendingPayloadLen + TAG_LEN;
      if (this.buf.byteLength < need) break;
      const encPayload = this.buf.subarray(0, need);
      const decPayloadBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: this.nonce as BufferSource },
        this.subkey,
        encPayload as BufferSource
      );
      incrementNonce(this.nonce);
      const plain = new Uint8Array(decPayloadBuf);
      parts.push(plain);
      totalLen += plain.byteLength;
      this.buf = this.buf.subarray(need);
      this.pendingPayloadLen = -1;
    }

    if (parts.length === 0) return new Uint8Array(0);
    if (parts.length === 1) return parts[0];
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of parts) {
      out.set(p, pos);
      pos += p.byteLength;
    }
    return out;
  }
}

export class SsAeadEncoder {
  readonly cipher: SsCipher;
  private keyLen: 16 | 32;
  private masterKey: Uint8Array;
  private subkey: CryptoKey | null = null;
  private salt: Uint8Array | null = null;
  private saltSent = false;
  private nonce = new Uint8Array(NONCE_LEN);

  constructor(password: string, cipher: SsCipher = 'aes-256-gcm') {
    this.cipher = cipher;
    this.keyLen = cipher === 'aes-256-gcm' ? 32 : 16;
    this.masterKey = evpBytesToKey(password, this.keyLen);
  }

  async encode(plain: Uint8Array): Promise<Uint8Array> {
    if (!this.subkey) {
      this.salt = new Uint8Array(this.keyLen);
      crypto.getRandomValues(this.salt);
      this.subkey = await deriveSubkey(this.masterKey, this.salt, this.keyLen === 32 ? 256 : 128);
    }

    const parts: Uint8Array[] = [];
    let totalLen = 0;

    if (!this.saltSent && this.salt) {
      parts.push(this.salt);
      totalLen += this.salt.byteLength;
      this.saltSent = true;
    }

    for (let offset = 0; offset < plain.byteLength; offset += MAX_CHUNK_SIZE) {
      const slice = plain.subarray(offset, Math.min(plain.byteLength, offset + MAX_CHUNK_SIZE));
      const lenBytes = new Uint8Array([(slice.byteLength >> 8) & 0x3f, slice.byteLength & 0xff]);
      const encLen = new Uint8Array(
        await crypto.subtle.encrypt(
          { name: 'AES-GCM', iv: this.nonce as BufferSource },
          this.subkey,
          lenBytes as BufferSource
        )
      );
      incrementNonce(this.nonce);
      const encPayload = new Uint8Array(
        await crypto.subtle.encrypt(
          { name: 'AES-GCM', iv: this.nonce as BufferSource },
          this.subkey,
          slice as BufferSource
        )
      );
      incrementNonce(this.nonce);
      parts.push(encLen, encPayload);
      totalLen += encLen.byteLength + encPayload.byteLength;
    }

    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of parts) {
      out.set(p, pos);
      pos += p.byteLength;
    }
    return out;
  }
}
