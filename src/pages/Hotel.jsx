import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { HOTELS, img, roomsOf, vnd } from '../data'
import { Btn, Wrap } from '../components/ui'
import { StaySticky, Summary, cartOf } from '../components/Cart'
import RoomPick from '../components/RoomPick'
import { left, quote } from '../engine'
import { useDraft } from '../draft'

const TABS = [['mo-ta', 'Mô tả'], ['tien-nghi', 'Tiện nghi'], ['vi-tri', 'Vị trí'], ['chinh-sach', 'Chính sách'], ['chon-phong', 'Chọn phòng']]

export default function Hotel() {
  const { id } = useParams()
  const nav = useNavigate()
  const d = useDraft()
  const hotel = HOTELS.find(h => h.id === id)
  const [pic, setPic] = useState(0)
  if (!hotel) return <Navigate to="/dat-phong" replace />

  const photos = [hotel.img, ...roomsOf(hotel)[0].imgs.slice(0, 3)]
  const cart = cartOf(hotel, d)
  const sec = 'mt-11 scroll-mt-44 [&_h2]:text-4xl [&_h2]:mb-3.5 [&_p]:text-[#46586c] [&_p]:max-w-[62ch]'

  return (
    <>
      <section className="relative h-[300px] lg:h-[400px] bg-[#1b3a5c] bg-cover bg-center text-white flex items-end rounded-b-[2.5rem] overflow-hidden" style={{ backgroundImage: `url(${img(hotel.img, 2000)})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/10 to-[#06182b]/80" />
        <Wrap className="relative pb-9 w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <nav className="flex flex-wrap gap-x-10 gap-y-2 text-[13px] tracking-[.14em] uppercase">{TABS.map(([h, l]) => <a key={h} href={`#${h}`} className="pb-2 border-b-2 border-transparent hover:border-white">{l}</a>)}</nav>
          <div className="font-serif text-5xl lg:text-7xl leading-none"><span className="font-sans text-sm tracking-[.14em] uppercase mr-2.5">Từ</span>{vnd(hotel.p)}<span className="font-sans text-sm tracking-[.14em] uppercase ml-2.5">/ đêm</span></div>
        </Wrap>
      </section>
      <StaySticky d={d} onSubmit={() => document.getElementById('chon-phong')?.scrollIntoView({ behavior: 'smooth' })} />
      <Wrap>
        <div className="pt-11 pb-7">
          <h1 className="text-5xl lg:text-6xl font-normal">{hotel.name}</h1>
          <p className="text-[#777] tracking-wide text-sm mt-2">{hotel.addr}<span className="ml-3 tracking-widest text-[#e0a800]" aria-label={`${hotel.stars} sao`}>{'★'.repeat(hotel.stars)}</span></p>
          <p className="mt-3 text-sm"><b className="bg-ink text-white rounded-lg px-2 py-1 mr-2">{hotel.rating}</b>Tuyệt vời · {hotel.reviews.toLocaleString('vi-VN')} đánh giá · <a className="text-sand-d underline" href={`tel:${hotel.phone.replace(/s/g, '')}`}>{hotel.phone}</a></p>
        </div>
        <div className="grid lg:grid-cols-[1fr_440px] gap-9 items-start pb-24">
          <div>
            <div className="aspect-[3/2] bg-[#c9d6e0] rounded-3xl overflow-hidden shadow-soft"><img src={img(photos[pic])} alt={hotel.name} className="w-full h-full object-cover" /></div>
            <div className="grid grid-cols-4 gap-2.5 mt-2.5">{photos.map((m, i) => <button key={m + i} aria-label={`Ảnh ${i + 1}`} aria-pressed={i === pic} onClick={() => setPic(i)} className={`aspect-[3/2] bg-[#c9d6e0] rounded-xl overflow-hidden hover:opacity-100 transition-opacity ${i === pic ? '' : 'opacity-60'}`}><img src={img(m, 400)} alt="" className="w-full h-full object-cover" /></button>)}</div>

            <div id="mo-ta" className={sec}><h2>Mô tả</h2><p>{hotel.d}</p><p className="mt-3">{hotel.about}</p></div>
            <div id="tien-nghi" className={sec}><h2>Tiện nghi</h2><div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">{Object.entries(hotel.groups).map(([g, l]) => <div key={g}><h3 className="text-xl mb-1">{g}</h3><ul>{l.map(t => <li key={t} className="py-1.5 border-b border-line text-[#46586c]">{t}</li>)}</ul></div>)}</div></div>
            <div id="vi-tri" className={sec}><h2>Vị trí</h2><p>{hotel.addr}.</p><ul className="mt-3 max-w-[460px]">{hotel.nearby.map(([n, k]) => <li key={n} className="flex justify-between py-2 border-b border-line text-[#46586c]"><span>{n}</span><span>{k}</span></li>)}</ul></div>
            <div id="chinh-sach" className={sec}><h2>Chính sách</h2><ul className="grid gap-2 text-[#46586c]"><li>• Nhận phòng từ {hotel.checkin}, trả phòng trước {hotel.checkout}.</li><li>• {hotel.child}</li><li>• {hotel.cancel}</li><li>• Giá cuối tuần (thứ Sáu, thứ Bảy) cao hơn 15%. Giá đã gồm thuế &amp; phí.</li><li>• Liên hệ: {hotel.email}</li></ul></div>

            <div id="chon-phong" className={sec}><h2>Chọn phòng</h2>
              <ul className="grid gap-4">{roomsOf(hotel).map(r => {
                const n = left(hotel, r, d.stay.in, d.stay.out), k = d.sel[r.id]
                const to = `/dat-phong/${hotel.id}/phong/${r.id}?${d.qs}`
                const p = quote(hotel, r, d.stay.in, d.stay.out, 1, 0, false)
                return (
                  <li key={r.id} className={`grid grid-cols-[110px_1fr] sm:grid-cols-[170px_1fr_150px_130px] items-center gap-x-5 gap-y-3 p-3 rounded-2xl border bg-white transition-shadow hover:shadow-soft ${k ? 'border-sand bg-mist' : 'border-line'} ${n < 1 ? 'opacity-60' : ''}`}>
                    <Link to={to} aria-label={`Xem chi tiết ${r.name}`} className="relative group/img overflow-hidden rounded-xl"><img src={img(r.imgs[0], 400)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover bg-[#c9d6e0] transition-transform duration-500 group-hover/img:scale-105" /><span className="absolute inset-x-0 bottom-0 bg-black/55 text-white text-xs py-1 text-center opacity-0 group-hover/img:opacity-100 transition-opacity">Xem {r.imgs.length} ảnh</span></Link>
                    <div><Link to={to} className="hover:text-sand-d transition-colors"><b className="font-serif text-2xl font-medium underline decoration-transparent hover:decoration-current">{r.name}</b></Link><p className="!text-sm text-mute">{r.size} m² · {r.bed} · tối đa {r.cap} khách</p><p className="!text-xs text-[#0e8c86] mt-1">{r.fac.join(' · ')}</p>{n > 0 && n <= 3 && <p className="!text-xs !text-[#c0392b] mt-1">Chỉ còn {n} phòng</p>}<Link to={to} className="text-xs text-sand-d underline">Chi tiết phòng</Link></div>
                    <p className="sm:text-right !text-ink"><span className="font-serif text-2xl text-[#0e8c86]">{vnd(p.avg)}</span><span className="block text-xs text-mute">/ phòng / đêm</span><span className="block text-xs text-mute mt-0.5">{vnd(p.room)} / {p.nights} đêm</span></p>
                    <RoomPick hotel={hotel} room={r} d={d} />
                  </li>)
              })}</ul>
            </div>
          </div>
          <Summary hotel={hotel} d={d} cart={cart}>
            {bad => <Btn className="w-full" disabled={bad} onClick={() => nav(`/dat-phong/${hotel.id}/thanh-toan?${d.qs}`)}>Tiếp tục</Btn>}
          </Summary>
        </div>
      </Wrap>
    </>
  )
}
