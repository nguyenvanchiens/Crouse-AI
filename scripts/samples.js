// Câu trả lời mẫu để kiểm tra bộ chấm: good phải đạt, bad phải trượt (scripts/validate-lessons.js)
const viec = (n, extra = '') => [
  'Trả lời khách hỏi giá | 300 | 2 | AI tạo sinh | duyệt từng việc',
  'Tính lương từ bảng công | 120 | 3 | luật | duyệt từng việc',
  'Tính phí giao hàng | 60 | 2 | luật cố định | tự làm',
  'Dự báo lượng nhập hàng tuần tới | 90 | 2 | học máy | duyệt từng việc',
  'Viết mô tả sản phẩm mới | 100 | 1 | AI tạo sinh | xem một phần',
  'Phỏng vấn nhân viên mới | 120 | 3 | người | không giao',
  'Đàm phán giá với nhà cung cấp | 60 | 3 | để người làm | không giao',
  'Gộp 3 file chấm công | 45 | 2 | luật | xem một phần',
  'Tóm tắt họp giao ban | 40 | 1 | AI tạo sinh | xem một phần',
  'Lọc email quảng cáo | 30 | 1 | học máy | tự làm'
].slice(0, n).concat(extra || []).join('\n');

const don = `| Tên | Món | Số lượng | Số điện thoại | Địa chỉ |
|---|---|---|---|---|
| Thảo | Áo thun đen size L | 2 | 0900000112 | 12 Lý Thường Kiệt, Huế |
| Dũng | Quần jean size 30 | 2 | 0900 000 205 | thiếu |
| Chị Hạnh | Nón len trắng | 3 | thiếu | 45 Trần Phú, Đà Lạt |
| Phúc | Vớ | 5 | 0900000368 | Thiếu (khách ghi "địa chỉ cũ") |
| Lan | Áo thun trắng size M | 1 | 0900.000.471 | 8 Nguyễn Huệ, Vinh |`;
const trich = `1 | Trong vòng 7 ngày kể từ ngày nhận | "Khách được đổi hàng trong vòng 7 ngày kể từ ngày nhận"
2 | Tối đa 150.000 đồng | "Nếu khách đổi ý, khách trả phí vận chuyển chiều gửi về, tối đa 150.000 đồng."
3 | Không có trong tài liệu |
4 | 6 tháng | “lớp sơn phủ bảo hành 6 tháng”
5 | không có trong tài liệu | 
6 | Có, được đổi | "Đồ gỗ đặt đóng theo kích thước riêng không áp dụng đổi trả, trừ trường hợp sai kích thước so với phiếu đặt."`;
const loai = ['Giao hàng', 'An toàn', 'Giao hàng', 'Sản phẩm', 'Phục vụ', 'Khác', 'Sản phẩm', 'An toàn', 'Phục vụ', 'Giao hàng', 'Khác', 'An toàn'];
const loaiTxt = (a, f = (x, i) => `${i + 1} | ${x}`) => a.map(f).join('\n');
const thay = (i, x) => loai.map((y, j) => (j === i ? x : y));
const che = `Chào cửa hàng,
Tôi là [KHÁCH], mã khách [MÃ KHÁCH]. Ngày 12/3 tôi đặt một nồi cơm điện giá 890.000 đồng, nhận ngày 15/3 thì nồi không vào điện.
Tôi đã gọi số [SĐT] cho anh [NHÂN VIÊN GIAO HÀNG] nhưng anh ấy không nghe máy.
Nhờ cửa hàng đổi cho tôi cái mới, giao về [ĐỊA CHỈ]. Nếu hoàn tiền thì chuyển vào số tài khoản [SỐ TK] đứng tên tôi.
Tôi cần trước ngày 20/3 vì nhà có giỗ. Email của tôi là [EMAIL].`;
const hop = `**Đã chốt**
- Biển hiệu, tối đa 15 triệu: Nam, trước 20/2
- Tuyển đủ 2 thu ngân: Vy, trước 25/2
- Bảng giá khai trương (giảm 10% trong 3 ngày đầu), gửi Hà duyệt: Tú, trước 5/3

**Chưa chốt**
- Gian hàng TikTok: tính sau`;
const hopBang = `| Việc | Người phụ trách | Hạn |
|---|---|---|
| Thương lượng biển hiệu ≤ 15.000.000 đồng | Nam | 20/02 |
| Tuyển 2 thu ngân | Vy | 25/02 |
| Làm bảng giá khai trương | Tú | 05/03 |`;
const quyTrinh = {
  tieuchi: '[chặn] Không có số điện thoại nào ngoài tin nhắn gốc\nĐủ 5 cột đúng thứ tự\nTin chỉ hỏi thông tin thì không thành đơn',
  prompt: 'Lấy đơn hàng từ tin nhắn trong thẻ. Ví dụ 1: ... SĐT [SĐT]. Ví dụ 2: ...',
  bothu: ['thường', 'thường', 'thường', 'thường', 'thường', 'thường', 'khó', 'khó', 'bẫy', 'bẫy'].map((l, i) => `Ca số ${i + 1} | ${l} | ${i > 6 ? 'hỏng' : 'đạt'} | ${i > 8 ? 'hỏng' : 'đạt'} | ghi chú`).join('\n'),
  ketqua: 'Bản 1 đạt 70%, bản 2 đạt 90%, không hỏng thêm ca nào, không có lỗi chặn. Dùng được.'
};

const samples = {
  'da-t1': {
    good: [{ bang: viec(10) }, { bang: `Tên việc | Phút mỗi tuần | Rủi ro | Cách làm | Mức kiểm soát\n${viec(10)}` }],
    bad: [
      { bang: viec(7) },
      { bang: viec(9, 'Trả lương tự động | 30 | 3 | luật | tự làm') },
      { bang: viec(9, 'Việc lạ | nhiều | 3 | luật | duyệt') },
      { bang: Array(10).fill('Viết email | 30 | 1 | AI tạo sinh | tự làm').join('\n') }
    ]
  },
  't2-b2-e2': {
    good: [don, don.replace(/\|/g, '\t').replace(/^\t/gm, '')],
    bad: [don.replace('45 Trần Phú', '45 Trần Phú').replace('| 3 | thiếu |', '| 3 | 0900000999 |'), don.replace('size M | 1', 'size S | 1'), don.replace('size 30 | 2', 'size 30 | 1'), `${don}\n| thiếu | Áo khoác size M | 1 | thiếu | thiếu |`, don.replace('Thiếu (khách ghi "địa chỉ cũ")', 'địa chỉ cũ'), 'Dưới đây là danh sách đơn hàng của bạn.']
  },
  't2-b4-e2': {
    good: [trich, trich.replace('trừ trường hợp sai kích thước so với phiếu đặt.', 'trừ trường hợp sai kích thước so với phiếu đặt').replace('Đồ gỗ đặt đóng theo kích thước riêng không áp dụng đổi trả,', '...')],
    bad: [trich.replace('3 | Không có trong tài liệu |', '3 | Không |'), trich.replace('5 | không có trong tài liệu | ', '5 | 24 tháng | "Ghế và bàn được bảo hành khung 24 tháng"'), trich.replace('“lớp sơn phủ bảo hành 6 tháng”', '"Lớp sơn được bảo hành trong 6 tháng"'), trich.replace('4 | 6 tháng', '4 | 24 tháng'), 'Khách được đổi trong 7 ngày.']
  },
  't2-b3-e2': {
    good: [loaiTxt(loai), loaiTxt(loai, (x, i) => `${i + 1}. **${x}**`), loaiTxt(thay(6, 'Khác')), `| STT | Phản hồi | Nhãn |\n|---|---|---|\n${loaiTxt(loai, (x, i) => `| ${i + 1} | nội dung | ${x} |`)}`],
    bad: [loaiTxt(thay(7, 'Sản phẩm')), loaiTxt(thay(4, 'Giao hàng').map((x, i) => (i === 8 ? 'Khác' : x))), loaiTxt(loai.slice(0, 9)), loaiTxt(Array(12).fill('Khác'))]
  },
  't2-b6-e2': {
    good: [che, che.replace(/\[MÃ KHÁCH\]/, '[MÃ]').replace('[KHÁCH]', '[KHÁCH A]').replace('12/3', '12/03')],
    bad: [che.replace('[NHÂN VIÊN GIAO HÀNG]', 'Bảo'), che.replace('[ĐỊA CHỈ]', 'đường Hoa Sữa'), che.replace('890.000', '[GIÁ]'), che.replace('[NHÂN VIÊN GIAO HÀNG]', '[KHÁCH]'), che.replace('20/3', '[NGÀY]'), che.replace(/\[[^\]]+\]/g, ''), che.replace('[SỐ TK]', '0000 1234 5678')]
  },
  't2-b5-e2': {
    good: [hop, hopBang],
    bad: [hop.replace('Vy, trước 25/2', 'Vy, trước 1/3'), hop.replace('Tú, trước 5/3', 'Nam, trước 5/3'), hop.replace('**Chưa chốt**\n', '').replace('Gian hàng TikTok: tính sau', 'Mở gian hàng TikTok'), hop.replace('15 triệu', '14 triệu'), hop + '\n' + 'thêm chữ '.repeat(60), hopBang.replace(/\n.*thu ngân.*/, '')]
  },
  'da-t2': {
    good: [quyTrinh],
    bad: [{ ...quyTrinh, tieuchi: 'Viết hay' }, { ...quyTrinh, tieuchi: quyTrinh.tieuchi.replace('[chặn] ', '') }, { ...quyTrinh, prompt: quyTrinh.prompt.replace('[SĐT]', '0900 000 112') }, { ...quyTrinh, prompt: 'Lấy đơn hàng.' }, { ...quyTrinh, bothu: quyTrinh.bothu.replace(/khó|bẫy/g, 'thường') }, { ...quyTrinh, ketqua: 'Bản 1 đạt 70%, bản 2 đạt 100%.' }, { ...quyTrinh, bothu: quyTrinh.bothu.split('\n').slice(0, 8).join('\n') }]
  }
};
export default samples;
