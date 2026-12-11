// chạy: node src/engine.check.js
import assert from 'node:assert'
const store = {}; globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => store[k] = v }
const { HOTELS, ROOMS } = await import('./data.js')
const E = await import('./engine.js')
const h = HOTELS[0], r = ROOMS[0], a = '2027-03-01', b = '2027-03-03'
const n = E.left(h, r, a, b)
assert(n >= 0)
assert.equal(E.nightsOf(a, b).length, 2)
assert.equal(E.quote(h, r, a, b, 2, 2, true).total, E.rate(h, r, a) * 2 + E.rate(h, r, E.day(a, 1)) * 2 + E.BREAKFAST * 2 * 2)
const rec = n > 0 && E.book({ hotelId: h.id, items: [{ roomId: r.id, qty: 1 }], in: a, out: b, guests: 2, phone: '0901 234 567' })
if (rec) {
  assert.equal(E.left(h, r, a, b), n - 1)
  assert(E.find(rec.code.toLowerCase(), '0901234567'))
  E.cancel(rec.code); assert.equal(E.left(h, r, a, b), n)
  assert.throws(() => E.book({ hotelId: h.id, items: [{ roomId: r.id, qty: n + 1 }], in: a, out: b, guests: 2, phone: '1' }))
}
console.log('ok')
// đoàn đông: 3 khách, 1 phòng Standard (cap 2) bị từ chối; Standard + Deluxe thì đủ chỗ
assert.throws(() => E.book({ hotelId: h.id, items: [{ roomId: 'standard', qty: 1 }], in: a, out: b, guests: 3, phone: '1' }), /đủ chỗ/)
const q = E.quoteAll(h, [{ roomId: 'standard', qty: 1 }, { roomId: 'deluxe', qty: 2 }], a, b, 3, false, false)
assert.equal(q.rooms, 3); assert.equal(q.cap, 2 + 6)
console.log('ok group')
