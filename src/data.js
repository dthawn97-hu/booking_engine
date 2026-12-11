// Dữ liệu mẫu — thay bằng API Bellhop khi nối booking engine thật.
export const img = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`
export const vnd = n => Math.round(n).toLocaleString('vi-VN') + '₫'
export const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-')

export const TYPES = ['Resort', 'Boutique', 'Business', 'Express']
export const PURPOSES = ['Công tác dài ngày', 'Công tác ngắn ngày', 'Du lịch nghỉ dưỡng', 'Khám phá thành phố', 'Lưu trú dài hạn', 'Staycation']
export const CITIES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Hội An', 'Đà Lạt']

// p = giá phòng rẻ nhất / đêm (đã gồm thuế & phí). rooms = các hạng phòng khách sạn có bán.
const POLICY = { child: 'Trẻ dưới 6 tuổi ở miễn phí khi dùng giường có sẵn. Giường phụ 350.000₫/đêm.', cancel: 'Giá linh hoạt hủy miễn phí qua trang Tra cứu. Giá tiết kiệm không hoàn hủy.' }
export const HOTELS = [
  { id: 'saigon-opera-grand', name: 'Saigon Opera Grand Hotel', stars: 5, rating: 9.1, reviews: 1286, type: 'Business', city: 'TP. Hồ Chí Minh', area: 'Quận 1', addr: '37 Hai Bà Trưng, Bến Nghé, Quận 1, TP.HCM', phone: '028 3822 4100', email: 'datphong@saigonoperagrand.vn', p: 1900000, tags: ['Công tác ngắn ngày', 'Công tác dài ngày', 'Khám phá thành phố'], am: ['Phòng họp', 'Gym', 'Lễ tân 24/7'], img: '1445019980597-93fa8acb246c', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe', 'family', 'suite'],
    d: 'Khách sạn 5 sao giữa trung tâm Quận 1, đi bộ 5 phút tới Nhà hát Thành phố và chợ Bến Thành.',
    about: 'Saigon Opera Grand có 212 phòng trên 18 tầng, thiết kế cho khách công tác: bàn làm việc rộng, Wi-Fi 300 Mbps, phòng họp sức chứa 120 khách và quầy lễ tân 24/7. Nhà hàng tầng 2 phục vụ buffet sáng món Việt và quốc tế, quầy bar tầng thượng nhìn ra sông Sài Gòn.',
    groups: { 'Ăn uống': ['Buffet sáng', 'Nhà hàng Việt – Âu', 'Rooftop bar'], 'Công tác': ['Phòng họp 120 khách', 'Business center', 'Wi-Fi 300 Mbps'], 'Thư giãn': ['Phòng gym 24/7', 'Hồ bơi tầng 6', 'Spa'], 'Dịch vụ': ['Lễ tân 24/7', 'Đưa đón sân bay (phụ phí)', 'Giặt ủi', 'Gửi hành lý'] },
    nearby: [['Nhà hát Thành phố', '0,3 km'], ['Chợ Bến Thành', '0,9 km'], ['Phố đi bộ Nguyễn Huệ', '0,6 km'], ['Sân bay Tân Sơn Nhất', '7 km']], ...POLICY },
  { id: 'aster-stay-vo-van-tan', name: 'Aster Stay Võ Văn Tần', stars: 3, rating: 8.4, reviews: 642, type: 'Express', city: 'TP. Hồ Chí Minh', area: 'Quận 3', addr: '210 Võ Văn Tần, Phường 5, Quận 3, TP.HCM', phone: '028 3930 2210', email: 'hello@asterstay.vn', p: 750000, tags: ['Công tác ngắn ngày', 'Khám phá thành phố'], am: ['Bữa sáng', 'Wi-Fi'], img: '1578683010236-d716f9a3f461', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe'],
    d: 'Khách sạn 3 sao gọn gàng trong khu yên tĩnh của Quận 3, gần quán cà phê, nhà hàng và Hồ Con Rùa.',
    about: 'Aster Stay có 58 phòng thiết kế tối giản, cách âm tốt, giường nệm cao su non và vòi sen áp lực mạnh. Bữa sáng gọi món được phục vụ tại tầng trệt từ 6:30 đến 10:00. Phù hợp chuyến công tác ngắn hoặc khách muốn ở trung tâm với chi phí hợp lý.',
    groups: { 'Ăn uống': ['Bữa sáng gọi món', 'Cà phê tại sảnh'], 'Tiện ích': ['Wi-Fi miễn phí', 'Thang máy', 'Lễ tân 24/7', 'Giặt ủi'], 'Phòng': ['Điều hòa', 'Smart TV', 'Ấm đun nước'] },
    nearby: [['Hồ Con Rùa', '0,6 km'], ['Dinh Độc Lập', '1,1 km'], ['Bảo tàng Chứng tích Chiến tranh', '1,3 km'], ['Sân bay Tân Sơn Nhất', '6 km']], ...POLICY },
  { id: 'hanoi-lotus-boutique', name: 'Hanoi Lotus Boutique Hotel', stars: 4, rating: 9.3, reviews: 2104, type: 'Boutique', city: 'Hà Nội', area: 'Phố cổ', addr: '27 Hàng Bạc, Hoàn Kiếm, Hà Nội', phone: '024 3926 5127', email: 'booking@hanoilotus.vn', p: 1650000, hot: 'Phổ biến nhất', tags: ['Khám phá thành phố', 'Công tác ngắn ngày'], am: ['Lễ tân 24/7', 'Bữa sáng', 'Wi-Fi'], img: '1566073771259-6a8506099945', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe', 'family', 'suite'],
    d: 'Boutique hotel 4 sao trong lòng phố cổ, phòng nhìn ra mái ngói rêu, cách Hồ Gươm 5 phút đi bộ.',
    about: 'Hanoi Lotus là tòa nhà thuộc địa được cải tạo thành 46 phòng, giữ gạch bông, cửa chớp gỗ và cầu thang xoắn nguyên bản. Mỗi sáng có bữa sáng phở và bánh cuốn tại sân trong, tối có lớp pha trà sen miễn phí. Nhân viên nói tiếng Anh, Pháp và Hàn.',
    groups: { 'Ăn uống': ['Bữa sáng Việt', 'Quán trà sân trong'], 'Trải nghiệm': ['Lớp pha trà sen', 'Tour phố cổ đi bộ (đặt trước)'], 'Dịch vụ': ['Lễ tân 24/7', 'Đưa đón sân bay (phụ phí)', 'Giặt ủi', 'Gửi hành lý'], 'Phòng': ['Điều hòa', 'Smart TV', 'Két an toàn'] },
    nearby: [['Hồ Hoàn Kiếm', '0,4 km'], ['Chợ Đồng Xuân', '0,8 km'], ['Nhà hát Lớn Hà Nội', '1,2 km'], ['Sân bay Nội Bài', '28 km']], ...POLICY },
  { id: 'west-lake-serenity', name: 'West Lake Serenity Resort', stars: 5, rating: 9.0, reviews: 877, type: 'Resort', city: 'Hà Nội', area: 'Tây Hồ', addr: '5 Từ Hoa, Quảng An, Tây Hồ, Hà Nội', phone: '024 3718 3305', email: 'stay@westlakeserenity.vn', p: 1850000, tags: ['Du lịch nghỉ dưỡng', 'Staycation'], am: ['Hồ bơi', 'Spa', 'View hồ'], img: '1455587734955-081b22074882', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe', 'family', 'suite'],
    d: 'Resort ven Hồ Tây với ban công nhìn hồ, buổi chiều có hoàng hôn ngay trước mặt.',
    about: 'West Lake Serenity có 96 phòng trải trên khuôn viên 1,2 ha: hồ bơi ngoài trời nhìn ra Hồ Tây, spa 6 phòng trị liệu và nhà hàng Á–Âu mở cửa đến 22:30. Khách staycation cuối tuần được tặng một buổi yoga sáng bên hồ.',
    groups: { 'Ăn uống': ['Buffet sáng', 'Nhà hàng Á – Âu', 'Lounge ven hồ'], 'Thư giãn': ['Hồ bơi ngoài trời', 'Spa', 'Yoga sáng cuối tuần', 'Phòng gym'], 'Gia đình': ['Khu vui chơi trẻ em', 'Giường phụ & cũi'], 'Dịch vụ': ['Lễ tân 24/7', 'Đưa đón sân bay (phụ phí)', 'Bãi đỗ xe miễn phí'] },
    nearby: [['Chùa Trấn Quốc', '2,5 km'], ['Phủ Tây Hồ', '1,4 km'], ['Phố cổ Hà Nội', '6 km'], ['Sân bay Nội Bài', '22 km']], ...POLICY },
  { id: 'my-khe-azure-beach', name: 'Mỹ Khê Azure Beach Resort', stars: 5, rating: 9.4, reviews: 3052, type: 'Resort', city: 'Đà Nẵng', area: 'Biển Mỹ Khê', addr: '88 Võ Nguyên Giáp, Phước Mỹ, Sơn Trà, Đà Nẵng', phone: '0236 3918 888', email: 'reservation@mykheazure.vn', p: 2100000, hot: 'Phổ biến nhất', tags: ['Du lịch nghỉ dưỡng', 'Staycation'], am: ['Hồ bơi', 'Spa', 'Sát biển'], img: '1542314831-068cd1dbfeeb', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe', 'family', 'suite'],
    d: 'Resort 5 sao sát biển Mỹ Khê: bước ra khỏi sảnh là chạm cát, hồ bơi vô cực nhìn thẳng ra biển Đông.',
    about: 'Mỹ Khê Azure có 184 phòng và villa, bãi biển riêng dài 120 m, hồ bơi vô cực, câu lạc bộ trẻ em và spa. Ba nhà hàng phục vụ hải sản miền Trung, món Âu và đồ nướng bên biển. Cách trung tâm Đà Nẵng 10 phút lái xe.',
    groups: { 'Ăn uống': ['Buffet sáng', '3 nhà hàng', 'Bar bên hồ bơi'], 'Biển & hồ bơi': ['Bãi biển riêng', 'Hồ bơi vô cực', 'Khăn & ghế nằm miễn phí'], 'Thư giãn': ['Spa', 'Phòng gym', 'Yoga bình minh'], 'Gia đình': ['Câu lạc bộ trẻ em', 'Giường phụ & cũi'], 'Dịch vụ': ['Lễ tân 24/7', 'Đưa đón sân bay (phụ phí)', 'Bãi đỗ xe miễn phí'] },
    nearby: [['Biển Mỹ Khê', '0 km'], ['Cầu Rồng', '5 km'], ['Bán đảo Sơn Trà', '8 km'], ['Sân bay Đà Nẵng', '6 km']], ...POLICY },
  { id: 'hoi-an-lantern-house', name: 'Hội An Lantern House', stars: 4, rating: 9.2, reviews: 1519, type: 'Boutique', city: 'Hội An', area: 'Phố cổ', addr: '28 Nguyễn Thái Học, Minh An, Hội An', phone: '0235 3861 028', email: 'book@hoianlantern.vn', p: 1550000, tags: ['Khám phá thành phố', 'Du lịch nghỉ dưỡng'], am: ['Sân vườn', 'Bữa sáng', 'Xe đạp miễn phí'], img: '1564501049412-61c2a3083791', checkin: '14:00', checkout: '12:00', rooms: ['standard', 'deluxe', 'family'],
    d: 'Nhà cổ gỗ hơn trăm năm tuổi giữa phố đèn lồng, đi bộ 3 phút tới Chùa Cầu.',
    about: 'Hội An Lantern House gồm 28 phòng quanh sân vườn nhiều cây xanh và một hồ bơi nhỏ. Khách được mượn xe đạp miễn phí, tham gia lớp làm đèn lồng mỗi chiều và nhận bữa sáng cao lầu hoặc mì Quảng nấu tại chỗ.',
    groups: { 'Ăn uống': ['Bữa sáng món Quảng', 'Quán cà phê sân vườn'], 'Trải nghiệm': ['Xe đạp miễn phí', 'Lớp làm đèn lồng', 'Tour làng rau Trà Quế (đặt trước)'], 'Thư giãn': ['Hồ bơi nhỏ', 'Massage (đặt trước)'], 'Dịch vụ': ['Lễ tân 24/7', 'Đưa đón sân bay Đà Nẵng (phụ phí)', 'Giặt ủi'] },
    nearby: [['Chùa Cầu', '0,3 km'], ['Chợ Hội An', '0,5 km'], ['Biển An Bàng', '4 km'], ['Sân bay Đà Nẵng', '30 km']], ...POLICY },
  { id: 'langbiang-pine-villas', name: 'Langbiang Pine Villas', stars: 4, rating: 8.9, reviews: 734, type: 'Resort', city: 'Đà Lạt', area: 'Lang Biang', addr: 'Thị trấn Lạc Dương, Lạc Dương, Lâm Đồng', phone: '0263 3848 107', email: 'stay@langbiangpine.vn', p: 2300000, tags: ['Du lịch nghỉ dưỡng', 'Staycation'], am: ['Hồ bơi nước nóng', 'Spa', 'Lò sưởi'], img: '1537996194471-e657df975ab4', checkin: '14:00', checkout: '12:00', rooms: ['deluxe', 'family', 'suite'],
    d: 'Villa gỗ dưới chân núi Lang Biang, sáng sớm có sương dày, tối có lò sưởi.',
    about: 'Langbiang Pine Villas gồm 32 villa gỗ thông rải trong rừng thông 3 ha, mỗi villa có lò sưởi và hiên riêng. Hồ bơi nước nóng, spa thảo mộc và nhà hàng lẩu – nướng đặc sản Đà Lạt. Cách trung tâm Đà Lạt 14 km, có xe đưa đón theo giờ.',
    groups: { 'Ăn uống': ['Buffet sáng', 'Nhà hàng lẩu – nướng', 'Cà phê đồi thông'], 'Thư giãn': ['Hồ bơi nước nóng', 'Spa thảo mộc', 'Lò sưởi trong villa'], 'Trải nghiệm': ['Trekking Lang Biang (đặt trước)', 'Đốt lửa trại tối thứ Bảy'], 'Dịch vụ': ['Lễ tân 24/7', 'Xe đưa đón trung tâm Đà Lạt', 'Bãi đỗ xe miễn phí'] },
    nearby: [['Núi Lang Biang', '3 km'], ['Chợ Đà Lạt', '14 km'], ['Hồ Xuân Hương', '15 km'], ['Sân bay Liên Khương', '45 km']], ...POLICY },
]
export const roomsOf = h => ROOMS.filter(r => h.rooms.includes(r.id))

// m = hệ số giá so với Standard, cap = số khách tối đa / phòng
export const ROOMS = [
  { id: 'standard', name: 'Superior Double', d: 'Phòng nhỏ gọn, ngập ánh sáng, phù hợp 1–2 khách. Giường đôi nệm cao su non, bàn làm việc, vòi sen áp lực mạnh.', cap: 2, m: 1, size: 28, bed: '1 giường đôi', fac: ['Cửa sổ lớn', 'Vòi sen đứng', 'Wi-Fi'], imgs: ['1631049307264-da0ec9d70304', '1582719478250-c89cae4dc85b', '1590490360182-c33d57733427', '1611892440504-42a792e24d32'] },
  { id: 'deluxe', name: 'Deluxe King', d: 'Rộng rãi hơn với giường King, góc làm việc và cửa sổ lớn nhìn ra thành phố hoặc khu vườn. Lựa chọn phổ biến nhất của khách ở 2–3 ngày.', cap: 3, m: 1.5, size: 36, bed: '1 giường King', fac: ['Ban công', 'Bồn tắm', 'Minibar'], imgs: ['1582719478250-c89cae4dc85b', '1631049307264-da0ec9d70304', '1611892440504-42a792e24d32', '1590490360182-c33d57733427'] },
  { id: 'family', name: 'Family Room', d: 'Hai giường đôi và khu sinh hoạt chung, phù hợp gia đình 3–4 người. Có tủ lạnh nhỏ và bếp pha trà, cà phê.', cap: 4, m: 1.9, size: 48, bed: '2 giường đôi', fac: ['Khu sinh hoạt chung', 'Bếp nhỏ', 'Wi-Fi'], imgs: ['1590490360182-c33d57733427', '1611892440504-42a792e24d32', '1631049307264-da0ec9d70304', '1582719478250-c89cae4dc85b'] },
  { id: 'suite', name: 'Executive Suite', d: 'Phòng khách riêng tách biệt phòng ngủ, bồn tắm nằm và tầm nhìn đẹp nhất khách sạn. Kèm ưu tiên nhận phòng sớm và trả phòng muộn tùy tình trạng phòng.', cap: 4, m: 2.6, size: 64, bed: '1 giường King + phòng khách', fac: ['Phòng khách riêng', 'Bồn tắm', 'View đẹp nhất'], imgs: ['1611892440504-42a792e24d32', '1590490360182-c33d57733427', '1582719478250-c89cae4dc85b', '1631049307264-da0ec9d70304'] },
]

