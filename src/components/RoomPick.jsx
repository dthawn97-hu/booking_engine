import { left, MAX_ROOMS } from '../engine'
import { roomsIn } from './Cart'

// nút Chọn / bộ đếm − + cho một hạng phòng
export default function RoomPick({ hotel, room, d }) {
  const n = left(hotel, room, d.stay.in, d.stay.out), k = d.sel[room.id] || 0
  if (k) return <div className="flex items-center justify-between rounded-full bg-ink text-white text-sm min-w-32"><button type="button" aria-label="Bớt 1 phòng" onClick={() => d.add(room.id, -1)} className="size-10 text-lg">−</button><b className="font-medium">{k}</b><button type="button" aria-label="Thêm 1 phòng" disabled={k >= n || roomsIn(d.sel) >= MAX_ROOMS} onClick={() => d.add(room.id, 1)} className="size-10 text-lg disabled:opacity-30">+</button></div>
  const full = n < 1
  return <button type="button" disabled={full || roomsIn(d.sel) >= MAX_ROOMS} onClick={() => d.add(room.id, 1)} className={`text-center px-5 py-2.5 text-sm font-medium rounded-full shadow-md transition-colors whitespace-nowrap ${full ? 'bg-[#c9d6e0] text-mute' : 'bg-[#1FB9B1] hover:bg-[#14a39b] text-ink'}`}>{full ? 'Hết phòng' : 'Chọn'}</button>
}
