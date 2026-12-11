import { roomsOf, vnd } from '../data'
import { day, iso, left, nightsOf, quoteAll, rate } from '../engine'
import { Wrap, inp, Btn } from './ui'

export const roomsIn = sel => Object.values(sel).reduce((s, n) => s + n, 0)

// tính giỏ + lý do chưa đặt được (rỗng = hợp lệ)
export function cartOf(hotel, d) {
  const { in: cin, out: cout } = d.stay, guests = d.stay.adults + d.stay.kids
  const items = roomsOf(hotel).filter(r => d.sel[r.id]).map(r => ({ room: r, roomId: r.id, qty: d.sel[r.id], n: left(hotel, r, cin, cout) }))
  const q = quoteAll(hotel, items, cin, cout, guests, d.bf, d.saver)
  const over = items.filter(i => i.n < i.qty)
  const problem = !items.length ? 'Chọn ít nhất một hạng phòng.'
    : over.length ? `${over.map(i => i.room.name).join(', ')} không đủ phòng trong ngày đã chọn (còn ${over.map(i => i.n).join('/')}).`
    : q.cap < guests ? `Mới đủ chỗ cho ${q.cap}/${guests} khách. Thêm phòng hoặc chọn hạng phòng lớn hơn.` : ''
  return { items, q, problem, guests }
}

export function Summary({ hotel, d, cart, children }) {
  const { items, q, problem, guests } = cart
  const { in: cin, out: cout } = d.stay
  return (
    <aside className="bg-ink text-white p-8 rounded-3xl shadow-lift lg:sticky lg:top-48">
      <h2 className="text-3xl font-normal">Đơn đặt phòng</h2>
      <p className="text-sm text-[#8fa3b8] mt-1">{hotel.name}</p>
      <p className="mt-4 text-sm">{cin} → {cout} · {q.nights} đêm<br /><span className="text-[#8fa3b8]">Nhận phòng từ {hotel.checkin} · trả phòng trước {hotel.checkout}</span><br />{d.stay.adults} người lớn{d.stay.kids ? `, ${d.stay.kids} trẻ em` : ''}</p>
      <ul className="my-4 grid gap-2 border-y border-[#24435f] py-4 text-sm">
        {items.length ? items.map(i => <li key={i.roomId} className="flex justify-between gap-3"><span>{i.qty} × {i.room.name}</span><span>{vnd(quoteAll(hotel, [i], cin, cout, 0, false, d.saver).room)}</span></li>) : <li className="text-[#8fa3b8]">Chưa chọn phòng nào.</li>}
        {d.saver && <li className="text-sand">Giá tiết kiệm −10% (không hoàn hủy)</li>}
        {d.bf && <li className="flex justify-between"><span>Bữa sáng × {guests} khách</span><span>{vnd(q.meal)}</span></li>}
      </ul>
      <details className="mb-3 text-sm text-[#c3d1de]"><summary className="cursor-pointer">Giá từng đêm</summary><ul className="mt-2 [&>li]:flex [&>li]:justify-between [&>li]:py-0.5">{nightsOf(cin, cout).map(x => <li key={x}><span>{x}</span><span>{vnd(items.reduce((s, i) => s + rate(hotel, i.room, x) * i.qty, 0) * (d.saver ? 0.9 : 1))}</span></li>)}</ul></details>
      <p className={`text-xs mb-3 ${q.cap >= guests ? 'text-sand' : 'text-[#e59a8f]'}`}>Sức chứa {q.cap}/{guests} khách</p>
      <p className="flex justify-between font-serif text-[28px]"><span>Tổng</span><span>{vnd(q.total)}</span></p>
      <p className="text-xs text-mute mb-4">Đã gồm thuế &amp; phí</p>
      {roomsIn(d.sel) >= 9 && <p className="text-xs text-[#c3d1de] mb-3">Tối đa 9 phòng/lần. Đoàn lớn hơn gọi <a className="text-sand underline" href="tel:+84345647745">+84 345 647 745</a>.</p>}
      {problem && <p role="alert" className="text-[#e59a8f] text-[13px] mb-3">{problem}</p>}
      {children(!!problem)}
    </aside>
  )
}

// thanh chọn ngày/khách dính khi cuộn, dùng cho màn danh sách phòng và chi tiết phòng
export function StaySticky({ d, onSubmit }) {
  const { stay, set } = d
  const lab = 'text-sm font-medium'
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit?.() }} className="sticky top-[88px] z-40 bg-white/95 backdrop-blur border-b border-line shadow-soft">
      <Wrap className="py-3 grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-3 items-end">
        <label className={lab}>Ngày đến<input type="date" required min={iso(new Date())} value={stay.in} onChange={e => set({ stay: { in: e.target.value, out: stay.out <= e.target.value ? day(e.target.value, 1) : stay.out } })} className={`${inp} mt-1 [color-scheme:light]`} /></label>
        <label className={lab}>Ngày đi<input type="date" required min={day(stay.in, 1)} value={stay.out} onChange={e => set({ stay: { out: e.target.value } })} className={`${inp} mt-1 [color-scheme:light]`} /></label>
        <label className={lab}>Người lớn<select value={stay.adults} onChange={e => set({ stay: { adults: +e.target.value } })} className={`${inp} mt-1`}>{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n}>{n}</option>)}</select></label>
        <label className={lab}>Trẻ em<select value={stay.kids} onChange={e => set({ stay: { kids: +e.target.value } })} className={`${inp} mt-1`}>{[0, 1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}</select></label>
        <Btn className="col-span-2 lg:col-span-1 h-12">Tìm phòng</Btn>
      </Wrap>
    </form>
  )
}
