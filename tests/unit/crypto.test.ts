import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { decrypt, encrypt } from '@/lib/crypto'

// Clé de test fixe : 64 caractères hex (256 bits). Jamais une vraie clé.
const KEY = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'

beforeEach(() => { process.env.ENCRYPTION_KEY = KEY })
afterEach(() => { delete process.env.ENCRYPTION_KEY })

describe('encrypt / decrypt', () => {
  it('round-trip: any plaintext comes back identical (unicode, long, accented)', () => {
    for (const s of ['hello', 'éàèàç — ünïcode ✓', 'x'.repeat(5000), 'line\nbreak\ttab']) {
      expect(decrypt(encrypt(s))).toBe(s)
    }
  })

  it('empty string round-trips too', () => {
    expect(decrypt(encrypt(''))).toBe('')
  })

  it('ciphertext format: three hex parts — iv (12 B) : authTag (16 B) : ciphertext', () => {
    const ct = encrypt('x')
    const parts = ct.split(':')
    expect(parts).toHaveLength(3)
    const [iv, tag, data] = parts
    expect(iv).toMatch(/^[0-9a-f]{24}$/)   // 12 octets
    expect(tag).toMatch(/^[0-9a-f]{32}$/)  // 16 octets
    expect(data).toMatch(/^[0-9a-f]+$/)
  })

  it('a random IV: encrypting the same plaintext twice yields different ciphertexts', () => {
    expect(encrypt('same')).not.toBe(encrypt('same'))
  })

  it('tampering the ciphertext is detected (GCM auth tag), never a silent wrong value', () => {
    const ct = encrypt('secret value')
    const [iv, tag, data] = ct.split(':')
    // On retourne un caractère hex du ciphertext → le tag GCM ne matche plus
    const flipped = data[0] === 'a' ? 'b' + data.slice(1) : 'a' + data.slice(1)
    expect(() => decrypt([iv, tag, flipped].join(':'))).toThrow()
  })

  it('tampering the auth tag is detected too', () => {
    const ct = encrypt('secret value')
    const [iv, tag, data] = ct.split(':')
    const flippedTag = tag[0] === 'a' ? 'b' + tag.slice(1) : 'a' + tag.slice(1)
    expect(() => decrypt([iv, flippedTag, data].join(':'))).toThrow()
  })

  it('rejects malformed input instead of crashing', () => {
    expect(() => decrypt('only-two-parts:xx')).toThrow()
    expect(() => decrypt('::::')).toThrow()
    // iv trop court (ne fait pas 12 octets)
    expect(() => decrypt(['ab'.repeat(11), 'a'.repeat(32), 'a'].join(':'))).toThrow()
  })
})
