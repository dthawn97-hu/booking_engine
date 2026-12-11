import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HOTELS, ROOMS, vnd } from '../data'
import { cancel, find } from '../engine'
import { Btn, Wrap, inp } from '../components/ui'

export default function Lookup() {
  const [f, setF] = useState({ code: '', phone: '' })
  const [b, setB] = useState(null)
  const [miss, setMiss] = useState(false)
  const search = e => { e.preventDefault(); const r = find(f.code, f.phone); setB(r || null); setMiss(!r) }
  const doCancel = () => { cancel(b.code); setB(find(b.code, b.phone)) }
  const hotel = b && HOTELS.find(h => h.id === b.hotelId)
  return (
    <Wrap className="py-16 max-w-[640px]">
      <h1 className="text-5xl mb-2">Tra cứu đặt phòng</h1>
      <p className="text-[#51647a] mb-8">Nhập mã đặt phòng và số điện thoại đã dùng khi đặt.</p>
      <form onSubmit={search} className="grid sm:grid-cols-[1fr_1fr_auto] gap-3">
        <input className={inp} placeholder="Mã đặt phòng (BHXXXXXX)" aria-label="Mã đặt phòng" required value={f.code} onChange={e => setF({ ...f, code: e.target.value })} />
        <input className={inp} type="tel" placeholder="Số điện thoại" aria-label="Số điện thoại" required value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
        <Btn>Tra cứu</Btn>
      </form>
      {miss && <p role="alert" className="mt-5 text-[#c0392b]">Không tìm thấy đặt phòng. Kiểm tra lại mã và số điện thoại.</p>}
      {b && (
        <section className="mt-8 rounded-2xl shadow-soft p-7 bg-white">
          <p className="text-sm text-mute">Mã {b.code}</p>
          <h2 className="text-3xl">{hotel.name}</h2>
          <p className={`text-sm font-medium mb-4 ${b.status === 'confirmed' ? 'text-[#0e8c86]' : 'text-[#c0392b]'}`}>{b.status === 'confirmed' ? 'Đã xác nhận' : 'Đã hủy'}</p>
          <dl className="grid gap-1.5 text-sm [&>div]:flex [&>div]:justify-between [&>div]:border-b [&>div]:border-line [&>div]:py-1.5">
            <div><dt>Phòng</dt><dd>{b.items.map(i => `${i.qty} × ${ROOMS.find(r => r.id === i.roomId).name}`).join(' + ')}</dd></div>
            <div><dt>Nhận → trả phòng</dt><dd>{b.in} → {b.out}</dd></div>
            <div><dt>Khách</dt><dd>{b.name} · {b.guests} người{b.bf ? ' · có bữa sáng' : ''}</dd></div>
            <div><dt>Gói giá</dt><dd>{b.saver ? 'Tiết kiệm (không hoàn hủy)' : 'Linh hoạt'}</dd></div>
            <div><dt>Thanh toán</dt><dd>{b.pay === 'online' ? 'Online' : 'Tại khách sạn'}</dd></div>
            <div className="font-serif text-2xl"><dt>Tổng</dt><dd>{vnd(b.total)}</dd></div>
          </dl>
          <div className="flex gap-3 mt-5">
            {b.status === 'confirmed' && !b.saver && <button onClick={doCancel} className="border border-line rounded-full px-6 h-11 text-sm hover:bg-mist">Hủy đặt phòng</button>}
            <Link to="/dat-phong" className="rounded-full px-6 h-11 inline-flex items-center text-sm text-sand-d underline">Đặt phòng mới</Link>
          </div>
        </section>
      )}
    </Wrap>
  )
}
