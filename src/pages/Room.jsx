import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { HOTELS, img, roomsOf, vnd } from '../data'
import { Btn, Wrap } from '../components/ui'
import { StaySticky, Summary, cartOf } from '../components/Cart'
import RoomPick from '../components/RoomPick'
import { left, quote } from '../engine'
import { useDraft } from '../draft'

export default function Room() {
  const { id, roomId } = useParams()
  const nav = useNavigate()
  const d = useDraft()
  const hotel = HOTELS.find(h => h.id === id), room = hotel && roomsOf(hotel).find(r => r.id === roomId)
  const [i, setI] = useState(0)
  if (!hotel || !room) return <Navigate to="/dat-phong" replace />

  const n = room.imgs.length, go = k => setI((i + k + n) % n)
  const { in: cin, out: cout } = d.stay
  const avail = left(hotel, room, cin, cout), p = quote(hotel, room, cin, cout, 1, 0, false, d.saver)
  const back = `/dat-phong/${hotel.id}?${d.qs}#chon-phong`
  const others = roomsOf(hotel).filter(r => r.id !== room.id)

  return (
    <>
      <StaySticky d={d} />
      <Wrap className="pt-8 pb-24">
        <Link to={back} className="text-sm text-sand-d underline">← Quay lại danh sách phòng · {hotel.name}</Link>
        <h1 className="text-5xl lg:text-6xl font-normal mt-4">{room.name}</h1>
        <p className="text-[#777] text-sm mt-2">{hotel.name} · {hotel.addr}</p>
        <div className="grid lg:grid-cols-[1fr_440px] gap-9 items-start mt-8">
          <div>
            <div className="relative aspect-[3/2] bg-[#c9d6e0] rounded-3xl overflow-hidden shadow-soft" onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
              <img src={img(room.imgs[i], 1400)} alt={`${room.name} - ảnh ${i + 1}`} className="size-full object-cover" />
              <button onClick={() => go(-1)} aria-label="Ảnh trước" className="absolute left-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/90 hover:bg-white text-2xl shadow-md">‹</button>
              <button onClick={() => go(1)} aria-label="Ảnh sau" className="absolute right-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/90 hover:bg-white text-2xl shadow-md">›</button>
              <span className="absolute bottom-4 left-4 bg-black/55 text-white text-xs px-3 py-1 rounded-full">{i + 1} / {n}</span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 mt-2.5">{room.imgs.map((m, j) => <button key={m + j} onClick={() => setI(j)} aria-label={`Ảnh ${j + 1}`} aria-pressed={j === i} className={`aspect-[3/2] rounded-xl overflow-hidden transition-opacity ${j === i ? '' : 'opacity-60 hover:opacity-100'}`}><img src={img(m, 400)} alt="" className="size-full object-cover" /></button>)}</div>

            <section className="mt-10 rounded-2xl border border-line p-6 flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="font-serif text-4xl text-[#0e8c86]">{vnd(p.avg)}<span className="text-sm font-sans text-mute"> / phòng / đêm</span></p>
                <p className="text-sm text-mute">{vnd(p.room)} cho {p.nights} đêm ({cin} → {cout}){d.saver ? ' · giá tiết kiệm' : ''}</p>
                <p className={`text-sm mt-1 ${avail < 1 ? 'text-[#c0392b]' : avail <= 3 ? 'text-[#c0392b]' : 'text-[#0e8c86]'}`}>{avail < 1 ? 'Hết phòng trong ngày đã chọn' : avail <= 3 ? `Chỉ còn ${avail} phòng` : `Còn ${avail} phòng trống`}</p>
              </div>
              <RoomPick hotel={hotel} room={room} d={d} />
            </section>

            <p className="mt-8 text-[#46586c] max-w-[62ch]">{room.d}</p>
            <h2 className="text-3xl mt-10 mb-3">Thông tin phòng</h2>
            <dl className="grid sm:grid-cols-2 gap-x-8 max-w-[640px] [&>div]:flex [&>div]:justify-between [&>div]:py-2.5 [&>div]:border-b [&>div]:border-line">
              <div><dt className="text-mute">Diện tích</dt><dd>{room.size} m²</dd></div>
              <div><dt className="text-mute">Giường</dt><dd>{room.bed}</dd></div>
              <div><dt className="text-mute">Sức chứa</dt><dd>tối đa {room.cap} khách</dd></div>
              <div><dt className="text-mute">Bữa sáng</dt><dd>tùy chọn khi thanh toán</dd></div>
            </dl>
            <h2 className="text-3xl mt-10 mb-3">Tiện nghi trong phòng</h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 max-w-[640px]">{[...room.fac, 'Điều hòa', 'Smart TV', 'Két an toàn', 'Phòng tắm riêng'].map(t => <li key={t} className="py-2.5 border-b border-line">{t}</li>)}</ul>
            <h2 className="text-3xl mt-10 mb-3">Chính sách</h2>
            <ul className="grid gap-2 text-[#46586c] max-w-[62ch]">
              <li>• Nhận phòng từ {hotel.checkin}, trả phòng trước {hotel.checkout}.</li>
              <li>• {hotel.child}</li>
              <li>• Giá linh hoạt: hủy miễn phí qua trang Tra cứu đặt phòng.</li>
              <li>• Giá tiết kiệm (−10%): không hoàn hủy, không đổi ngày.</li>
              <li>• Giá cuối tuần (thứ Sáu, thứ Bảy) cao hơn 15%. Giá đã gồm thuế &amp; phí.</li>
            </ul>
            {others.length > 0 && <h2 className="text-3xl mt-10 mb-3">Hạng phòng khác</h2>}
            <ul className="grid sm:grid-cols-3 gap-4">{others.map(r => <li key={r.id}><Link to={`/dat-phong/${hotel.id}/phong/${r.id}?${d.qs}`} className="block group"><img src={img(r.imgs[0], 500)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover bg-[#c9d6e0]" /><b className="font-serif text-xl font-medium group-hover:text-sand-d">{r.name}</b><span className="block text-sm text-mute">từ {vnd(quote(hotel, r, cin, cout, 1, 0, false).avg)} / đêm</span></Link></li>)}</ul>
          </div>
          <Summary hotel={hotel} d={d} cart={cartOf(hotel, d)}>
            {bad => <Btn className="w-full" disabled={bad} onClick={() => nav(`/dat-phong/${hotel.id}/thanh-toan?${d.qs}`)}>Tiếp tục</Btn>}
          </Summary>
        </div>
      </Wrap>
    </>
  )
}
