import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CITIES, HOTELS } from '../data'

const PERKS = [['Giá tốt nhất khi đặt trực tiếp', 'Không phí trung gian'], ['Xác nhận tức thì', 'Mã đặt phòng ngay sau khi đặt'], ['Hủy miễn phí', 'Với gói giá linh hoạt'], ['Phòng trống thời gian thực', 'Giá và tồn phòng luôn mới']]

const top = ({ isActive }) => `block py-3.5 tracking-wide text-[13.5px] whitespace-nowrap transition-colors hover:text-white ${isActive ? 'text-white' : 'text-[#a9bacb]'}`

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50)
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur-md shadow-lg shadow-black/10">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 h-[88px] flex items-center justify-between">
          <Link to="/dat-phong" className="text-white text-center leading-none shrink-0 whitespace-nowrap">
            <b className="block font-normal tracking-[.28em] text-xl">HOTEL BOOKING</b>
            <small className="text-[8px] tracking-[.35em] text-[#8fa3b8]">ĐẶT PHÒNG TRỰC TIẾP</small>
          </Link>
          <nav className="flex items-center gap-6">
            <NavLink to="/dat-phong" end className={top}>Đặt phòng</NavLink>
            <NavLink to="/dat-phong/tra-cuu" className={top}>Tra cứu đặt phòng</NavLink>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="bg-ink text-white mt-8">
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map(([t, d]) => <div key={t} className="flex gap-3"><span className="mt-1 size-5 shrink-0 rounded-full bg-sand text-ink text-xs grid place-items-center font-bold">✓</span><p><b className="block font-medium">{t}</b><span className="text-sm text-[#8fa3b8]">{d}</span></p></div>)}
          </div>
        </div>
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-14 grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <b className="block font-normal tracking-[.28em] text-xl">HOTEL BOOKING</b>
            <small className="text-[9px] tracking-[.35em] text-[#8fa3b8]">ĐẶT PHÒNG TRỰC TIẾP</small>
            <p className="text-[#a9bacb] text-sm mt-5 max-w-[38ch]">Hệ thống đặt phòng trực tiếp của {HOTELS.length} khách sạn và resort tại {CITIES.length} điểm đến. Xem phòng trống và giá theo thời gian thực, xác nhận ngay, không qua trung gian.</p>
            <ul className="flex flex-wrap gap-2 mt-5 text-xs text-[#a9bacb]">{['Thẻ nội địa', 'Visa / Mastercard', 'Chuyển khoản', 'Tại khách sạn'].map(m => <li key={m} className="border border-white/20 rounded-full px-3 py-1">{m}</li>)}</ul>
          </div>
          <nav aria-label="Điểm đến">
            <h3 className="text-xl mb-4">Điểm đến</h3>
            <ul className="grid gap-2.5 text-sm text-[#a9bacb]">{CITIES.map(c => <li key={c}><Link className="hover:text-sand" to={`/dat-phong?city=${encodeURIComponent(c)}`}>{c}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Đặt phòng">
            <h3 className="text-xl mb-4">Đặt phòng</h3>
            <ul className="grid gap-2.5 text-sm text-[#a9bacb]">
              <li><Link className="hover:text-sand" to="/dat-phong">Tìm phòng trống</Link></li>
              <li><Link className="hover:text-sand" to="/dat-phong/tra-cuu">Tra cứu đặt phòng</Link></li>
              <li><Link className="hover:text-sand" to="/dat-phong/tra-cuu">Hủy / đổi đặt phòng</Link></li>
              {HOTELS.filter(h => h.hot).map(h => <li key={h.id}><Link className="hover:text-sand" to={`/dat-phong/${h.id}`}>{h.name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h3 className="text-xl mb-4">Hỗ trợ khách hàng</h3>
            <a className="text-2xl tracking-wider block" href="tel:+84345647745">+84 345 647 745</a>
            <p className="text-xs tracking-[.14em] uppercase text-mute mt-1 mb-4">Hoạt động 24/7</p>
            <ul className="grid gap-2 text-sm text-[#a9bacb]">
              <li>Đặt trên 9 phòng: gọi hotline để được báo giá đoàn trong ngày.</li>
              <li><a className="hover:text-sand" href="mailto:datphong@hotelbooking.vn">datphong@hotelbooking.vn</a></li>
            </ul>
          </div>
        </div>
        <div className="bg-[#0a2139]"><div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-5 flex flex-wrap gap-3 justify-between text-xs text-mute">
          <p>© {new Date().getFullYear()} Hotel Booking. Giá hiển thị đã gồm thuế &amp; phí, tính bằng VNĐ.</p>
          <p>Đặt trực tiếp · Giá tốt nhất · Hủy linh hoạt</p>
        </div></div>
      </footer>
    </>
  )
}
