import { useSearchParams } from 'react-router-dom'
import { ROOMS } from './data'
import { day, iso } from './engine'

// Giỏ đặt phòng nằm trên URL: ngày, khách, phòng đã chọn, gói giá, bữa sáng.
// Nhờ vậy chuyển giữa các màn (danh sách → chi tiết phòng → thanh toán) không mất lựa chọn, và link chia sẻ được.
export const qs = d => new URLSearchParams({
  in: d.stay.in, out: d.stay.out, adults: d.stay.adults, kids: d.stay.kids,
  ...(Object.keys(d.sel).length && { rooms: Object.entries(d.sel).map(([k, v]) => `${k}:${v}`).join(',') }),
  ...(d.saver && { plan: 'saver' }), ...(d.bf && { bf: '1' }),
}).toString()

export function useDraft() {
  const [q, setQ] = useSearchParams()
  const cin = q.get('in') || iso(new Date())
  const out = q.get('out') > cin ? q.get('out') : day(cin, 1)
  const d = {
    stay: { in: cin, out, adults: +(q.get('adults') || q.get('guests')) || 2, kids: +q.get('kids') || 0 },
    sel: Object.fromEntries((q.get('rooms') || '').split(',').map(x => x.split(':')).filter(([id, n]) => ROOMS.some(r => r.id === id) && +n > 0).map(([id, n]) => [id, +n])),
    saver: q.get('plan') === 'saver', bf: q.get('bf') === '1',
  }
  const set = p => setQ(qs({ ...d, ...p, stay: { ...d.stay, ...p.stay } }), { replace: true })
  const add = (id, n) => { const { [id]: cur = 0, ...rest } = d.sel; set({ sel: cur + n > 0 ? { ...rest, [id]: cur + n } : rest }) }
  return { ...d, set, add, qs: qs(d) }
}
