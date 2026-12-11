import { Link, useParams } from 'react-router-dom'
import { HOTELS, ROOMS, vnd } from '../data'
import { load } from '../engine'
import { Wrap } from '../components/ui'

export default function Done() {
  const { code } = useParams()
  const b = load().find(x => x.code === code)
  if (!b) return <Wrap className="py-24 text-center"><h1 className="text-4xl">Không tìm thấy đặt phòng</h1><Link to="/dat-phong/tra-cuu" className="text-sand-d underline">Tra cứu bằng mã và số điện thoại</Link></Wrap>
  const hotel = HOTELS.find(h => h.id === b.hotelId)
  return (
    <Wrap className="py-16 max-w-[680px] text-center">
      <p className="text-sand-d tracking-[.14em] uppercase text-sm">Đặt phòng thành công</p>
      <p className="font-serif text-6xl tracking-widest my-3">{b.code}</p>
      <p className="text-[#51647a]">Xác nhận đã gửi tới {b.email}. Hãy lưu mã này để tra cứu hoặc hủy.</p>
      <dl className="mt-8 rounded-2xl shadow-soft p-7 text-left grid gap-1.5 text-sm [&>div]:flex [&>div]:justify-between [&>div]:gap-6 [&>div]:border-b [&>div]:border-line [&>div]:py-1.5">
        <div><dt>Khách sạn</dt><dd>{hotel.name}</dd></div>
        <div><dt>Phòng</dt><dd>{b.items.map(i => `${i.qty} × ${ROOMS.find(r => r.id === i.roomId).name}`).join(' + ')}</dd></div>
        <div><dt>Nhận → trả phòng</dt><dd>{b.in} → {b.out}</dd></div>
        <div><dt>Khách</dt><dd>{b.name} · {b.guests} người{b.bf ? ' · có bữa sáng' : ''}</dd></div>
        <div><dt>Gói giá</dt><dd>{b.saver ? 'Tiết kiệm (không hoàn hủy)' : 'Linh hoạt (hủy miễn phí)'}</dd></div>
        <div><dt>Thanh toán</dt><dd>{b.pay === 'online' ? 'Online (chờ thanh toán)' : 'Tại khách sạn'}</dd></div>
        {b.note && <div><dt>Yêu cầu</dt><dd>{b.note}</dd></div>}
        <div className="font-serif text-2xl"><dt>Tổng</dt><dd>{vnd(b.total)}</dd></div>
      </dl>
      <div className="mt-6 flex justify-center gap-4"><Link to="/dat-phong/tra-cuu" className="border border-line rounded-full px-6 h-11 inline-flex items-center hover:bg-mist">Tra cứu / hủy</Link><Link to="/dat-phong" className="rounded-full px-6 h-11 inline-flex items-center text-sand-d underline">Đặt phòng mới</Link></div>
    </Wrap>
  )
}
