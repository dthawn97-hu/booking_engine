import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { HOTELS, vnd } from '../data'
import { BREAKFAST, book } from '../engine'
import { Btn, Wrap, inp } from '../components/ui'
import { Summary, cartOf } from '../components/Cart'
import { useDraft } from '../draft'

const PAY = [['hotel', 'Thanh toán tại khách sạn'], ['online', 'Thanh toán online (thẻ / chuyển khoản)']]
const lab = 'block text-sm font-medium'

export default function Checkout() {
  const { id } = useParams()
  const nav = useNavigate()
  const d = useDraft()
  const hotel = HOTELS.find(h => h.id === id)
  const [c, setC] = useState({ name: '', phone: '', email: '', note: '' })
  const [pay, setPay] = useState('hotel')
  const [err, setErr] = useState('')
  if (!hotel) return <Navigate to="/dat-phong" replace />
  const cart = cartOf(hotel, d)
  if (cart.problem && !err) return <Navigate to={`/dat-phong/${id}?${d.qs}#chon-phong`} replace />
  const f = k => e => setC({ ...c, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (!c.name.trim() || !/^[0-9+\s]{9,}$/.test(c.phone) || !/^\S+@\S+\.\S+$/.test(c.email)) return setErr('Nhập họ tên, số điện thoại và email hợp lệ để chúng tôi gửi xác nhận.')
    try {
      // ponytail: thanh toán online chỉ ghi nhận lựa chọn; gắn cổng thanh toán (VNPay/MoMo...) tại đây trước khi book()
      const r = book({ hotelId: hotel.id, items: cart.items.map(({ roomId, qty }) => ({ roomId, qty })), in: d.stay.in, out: d.stay.out, guests: cart.guests, adults: d.stay.adults, kids: d.stay.kids, bf: d.bf, pay, saver: d.saver, total: cart.q.total, ...c })
      nav(`/dat-phong/xac-nhan/${r.code}`, { replace: true })
    } catch (x) { setErr(x.message) }
  }

  return (
    <Wrap className="pt-8 pb-24">
      <Link to={`/dat-phong/${id}?${d.qs}#chon-phong`} className="text-sm text-sand-d underline">← Sửa phòng đã chọn</Link>
      <h1 className="text-5xl font-normal mt-4 mb-8">Thông tin &amp; thanh toán</h1>
      <div className="grid lg:grid-cols-[1fr_440px] gap-9 items-start">
        <form id="thanh-toan" onSubmit={submit} noValidate className="grid gap-8">
          <section className="rounded-2xl border border-line p-6 grid sm:grid-cols-2 gap-4">
            <h2 className="sm:col-span-2 text-3xl">Người đặt phòng</h2>
            <label className={`${lab} sm:col-span-2`}>Họ tên<input className={`${inp} mt-1`} autoComplete="name" value={c.name} onChange={f('name')} /></label>
            <label className={lab}>Số điện thoại<input className={`${inp} mt-1`} type="tel" autoComplete="tel" value={c.phone} onChange={f('phone')} /></label>
            <label className={lab}>Email<input className={`${inp} mt-1`} type="email" autoComplete="email" value={c.email} onChange={f('email')} /></label>
            <label className={`${lab} sm:col-span-2`}>Yêu cầu đặc biệt (không bắt buộc)<textarea className={`${inp} mt-1 h-24 py-3`} placeholder="Giờ đến dự kiến, tầng cao, giường phụ…" value={c.note} onChange={f('note')} /></label>
          </section>
          <section className="rounded-2xl border border-line p-6 grid gap-3">
            <h2 className="text-3xl">Gói giá &amp; dịch vụ</h2>
            {[[false, 'Giá linh hoạt', 'Hủy miễn phí qua trang Tra cứu'], [true, 'Giá tiết kiệm −10%', 'Không hoàn hủy, không đổi ngày']].map(([v, t, s]) => (
              <label key={t} className={`flex gap-3 items-start rounded-xl border px-4 py-3 cursor-pointer ${d.saver === v ? 'border-sand bg-mist' : 'border-line'}`}><input type="radio" name="plan" className="accent-sand size-4 mt-1" checked={d.saver === v} onChange={() => d.set({ saver: v })} /><span><b className="font-medium block">{t}</b><span className="text-sm text-mute">{s}</span></span></label>))}
            <label className="flex gap-3 items-center cursor-pointer"><input type="checkbox" className="accent-sand size-4" checked={d.bf} onChange={e => d.set({ bf: e.target.checked })} />Thêm bữa sáng ({vnd(BREAKFAST)}/người/đêm)</label>
          </section>
          <section className="rounded-2xl border border-line p-6 grid gap-3">
            <h2 className="text-3xl">Hình thức thanh toán</h2>
            {PAY.map(([v, l]) => <label key={v} className="flex gap-3 items-center cursor-pointer"><input type="radio" name="pay" className="accent-sand size-4" checked={pay === v} onChange={() => setPay(v)} />{l}</label>)}
          </section>
        </form>
        <Summary hotel={hotel} d={d} cart={cart}>
          {bad => <>
            {err && <p role="alert" className="text-[#e59a8f] text-[13px] mb-3">{err}</p>}
            <Btn form="thanh-toan" className="w-full" disabled={bad}>Xác nhận đặt phòng</Btn>
            <p className="text-xs text-mute text-center mt-3">{d.saver ? 'Gói không hoàn hủy.' : 'Hủy miễn phí qua trang Tra cứu.'}</p>
          </>}
        </Summary>
      </div>
    </Wrap>
  )
}
