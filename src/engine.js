// Lõi booking engine: tồn phòng theo đêm, giá theo ngày, lưu đặt phòng.
// ponytail: tồn kho "nền" giả lập + đặt phòng lưu localStorage. Thay hai hàm stock()/sold() và load()/save()
// bằng API PMS / backend Bellhop khi nối thật; phần còn lại giữ nguyên.
import { HOTELS, ROOMS } from './data.js'

export const BREAKFAST = 180000
const KEY = 'be-bookings-v2'
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
export const iso = d => d.toISOString().slice(0, 10)
export const day = (s, n = 0) => iso(new Date(new Date(s).getTime() + n * 864e5))
export const nightsOf = (a, b) => { const o = []; for (let d = a; d < b; d = day(d, 1)) o.push(d); return o }
export const fit = (r, guests) => Math.ceil(guests / r.cap) // số phòng tối thiểu cho đoàn khách

export const MAX_ROOMS = 9 // vượt mức này chuyển sang báo giá đoàn qua hotline
// bản ghi cũ (1 hạng phòng) được chuẩn hóa về items[]
export const load = () => JSON.parse(localStorage.getItem(KEY) || '[]').map(b => b.items ? b : { ...b, items: [{ roomId: b.roomId, qty: b.qty }] })
const save = b => localStorage.setItem(KEY, JSON.stringify(b))

const stock = (h, r) => 2 + hash(h.id + r.id) % 5
const sold = (h, r, d) => Math.floor(hash(h.id + r.id + d) % (stock(h, r) + 1) * 0.8)
export const rate = (h, r, d) => { const w = new Date(d).getUTCDay(); return Math.round(h.p * r.m * (w === 5 || w === 6 ? 1.15 : 1) / 1000) * 1000 }

// số phòng còn trống ít nhất trong các đêm ở
export function left(h, r, cin, cout) {
  const bs = load().filter(b => b.status === 'confirmed' && b.hotelId === h.id).map(b => ({ ...b, qty: b.items.filter(i => i.roomId === r.id).reduce((s, i) => s + i.qty, 0) }))
  return Math.min(...nightsOf(cin, cout).map(d => stock(h, r) - sold(h, r, d) - bs.filter(b => b.in <= d && d < b.out).reduce((s, b) => s + b.qty, 0)))
}

export const SAVER = 0.9 // gói tiết kiệm: -10%, không hoàn hủy
export function quote(h, r, cin, cout, qty, guests, bf, saver = false) {
  const ns = nightsOf(cin, cout)
  const room = Math.round(ns.reduce((s, d) => s + rate(h, r, d), 0) * qty * (saver ? SAVER : 1) / 1000) * 1000
  const meal = bf ? BREAKFAST * guests * ns.length : 0
  return { nights: ns.length, avg: room / qty / ns.length, room, meal, total: room + meal }
}

// báo giá nhiều hạng phòng: items = [{ roomId, qty }]
export function quoteAll(h, items, cin, cout, guests, bf, saver) {
  const rooms = items.reduce((s, i) => s + i.qty, 0)
  const room = items.reduce((s, i) => s + quote(h, ROOMS.find(r => r.id === i.roomId), cin, cout, i.qty, 0, false, saver).room, 0)
  const nights = nightsOf(cin, cout).length
  const meal = bf ? BREAKFAST * guests * nights : 0
  return { nights, rooms, room, meal, total: room + meal, cap: items.reduce((s, i) => s + i.qty * ROOMS.find(r => r.id === i.roomId).cap, 0) }
}

export function book(b) {
  const h = HOTELS.find(x => x.id === b.hotelId)
  if (!b.items.length || b.items.reduce((s, i) => s + i.qty, 0) > MAX_ROOMS) throw new Error('Số phòng không hợp lệ.')
  if (b.items.reduce((s, i) => s + i.qty * ROOMS.find(r => r.id === i.roomId).cap, 0) < b.guests) throw new Error('Các phòng đã chọn chưa đủ chỗ cho số khách.')
  if (b.items.some(i => left(h, ROOMS.find(r => r.id === i.roomId), b.in, b.out) < i.qty)) throw new Error('Rất tiếc, hạng phòng này vừa hết trong ngày bạn chọn. Vui lòng chọn ngày hoặc hạng phòng khác.')
  const rec = { ...b, code: 'BH' + Math.random().toString(36).slice(2, 8).toUpperCase(), status: 'confirmed', at: new Date().toISOString() }
  save([...load(), rec])
  return rec
}

export const find = (code, phone) => load().find(b => b.code === code.trim().toUpperCase() && b.phone.replace(/\D/g, '') === phone.replace(/\D/g, ''))
export const cancel = code => save(load().map(b => b.code === code ? { ...b, status: 'cancelled' } : b))
