// Chương 2, nửa sau: t2-b6, t2-b5, t2-b7, t2-b8
import { fmt, noAccent, words } from '../../lib/grade.js';

// ---------- t2-b6-e2: che dữ liệu cá nhân ----------
const EMAIL = `Chào cửa hàng,
Tôi là Trần Thị Mai Hương, mã khách KH-20418. Ngày 12/3 tôi đặt một nồi cơm điện giá 890.000 đồng, nhận ngày 15/3 thì nồi không vào điện.
Tôi đã gọi số 0900 000 731 cho anh Đặng Quốc Bảo bên giao hàng nhưng anh ấy không nghe máy.
Nhờ cửa hàng đổi cho tôi cái mới, giao về số 27 đường Hoa Sữa, phường Tân Lập. Nếu hoàn tiền thì chuyển vào số tài khoản 0000 1234 5678 đứng tên tôi.
Tôi cần trước ngày 20/3 vì nhà có giỗ. Email của tôi là huong.tran@example.com.`;

function checkChe(text) {
  const t = String(text).normalize('NFC'), num = t.replace(/[\s.\-]/g, ''), low = noAccent(t);
  const leak = [
    ['Tên khách', /Mai Hương|(?<!\p{L})Hương(?!\p{L})|Trần Thị/u.test(t), 'Vẫn còn tên khách. Thay bằng nhãn như [KHÁCH].'],
    ['Tên nhân viên giao hàng', /Quốc Bảo|(?<!\p{L})Bảo(?!\p{L})|Đặng Quốc/u.test(t), 'Vẫn còn tên anh giao hàng. Người thứ hai trong thư cũng là một người thật.'],
    ['Mã khách', /20418/.test(num), 'Mã khách tra ra được người thật trong hệ thống công ty.'],
    ['Số điện thoại', /0900000731/.test(num) || /000\s*731/.test(t), 'Vẫn còn số điện thoại.'],
    ['Địa chỉ', /hoa sua|tan lap/.test(low), 'Vẫn còn tên đường hoặc phường.'],
    ['Số tài khoản', /000012345678/.test(num) || /1234\s*5678/.test(t), 'Vẫn còn số tài khoản.'],
    ['Email', /huong\.tran|@example/.test(low), 'Vẫn còn địa chỉ email.']
  ].map(([label, bad, why]) => ({ ok: !bad, label: `Che: ${label.toLowerCase()}`, why: bad ? why : '' }));
  const keep = [
    ['món hàng', /noi com/, 'AI cần biết món gì để trả lời.'],
    ['lỗi gặp phải', /khong vao dien|khong len dien|khong co dien/, 'Không biết lỗi gì thì câu trả lời sẽ chung chung.'],
    ['ngày đặt và ngày nhận', /12\/0?3[\s\S]*15\/0?3/, 'Ngày nhận quyết định còn trong hạn đổi trả hay không. Ngày không giúp tìm ra ai.'],
    ['giá tiền', /890/, 'Giá cần cho phương án hoàn tiền, và không chỉ ra người mua.'],
    ['khách muốn đổi cái mới', /doi (cho|cai|san|moi|hang|noi)|doi .{0,20}moi/, 'Đây là yêu cầu chính của khách.'],
    ['hạn 20/3', /20\/0?3/, 'Hạn này quyết định thư trả lời phải hứa điều gì.']
  ].map(([label, re, why]) => ({ ok: re.test(low), label: `Giữ: ${label}`, why: re.test(low) ? '' : `Bị mất. ${why}` }));
  const labels = [...new Set((t.match(/\[[^\]\n]{1,40}\]/g) || []).map(plainLabel))];
  const a = t.match(/tôi là\s*(\[[^\]]+\])/i)?.[1], b = t.match(/anh\s*(\[[^\]]+\])/i)?.[1];
  const same = a && b && plainLabel(a) === plainLabel(b);
  const lab = { ok: labels.length >= 5 && !same, label: 'Nhãn đọc được, mỗi người một nhãn', why: same ? 'Khách và người giao hàng đang dùng chung một nhãn. AI sẽ tưởng là một người.' : labels.length < 5 ? `Mới thấy ${labels.length} nhãn trong ngoặc vuông. Xóa trắng thì câu bị cụt, hãy thay bằng nhãn như [KHÁCH], [SĐT], [ĐỊA CHỈ].` : '' };
  const items = [...leak, ...keep, lab], ok = items.every(i => i.ok);
  const lost = leak.filter(i => !i.ok).length;
  return { ok, title: ok ? 'Che kín mà vẫn đủ thông tin để làm việc.' : lost ? `Còn ${lost} chỗ lộ người thật.` : 'Đã che kín, nhưng mất thông tin AI cần.', items };
}
const plainLabel = s => noAccent(s).replace(/[[\]\s_-]/g, '');

// ---------- t2-b5-e2: ghi chú họp thành biên bản ----------
const HOP = `Họp chuẩn bị khai trương chi nhánh Cần Thơ (ghi nhanh)
Hà: Khai trương 15/3, không dời nữa nha.
Nam: Biển hiệu em hỏi bên Ánh Dương rồi, họ báo 18 triệu.
Hà: Đắt. Chốt mức 15 triệu trở xuống. Nam thương lượng lại, xong trước 20/2.
Nam: Dạ.
Vy: Mình còn thiếu 2 bạn thu ngân.
Hà: Vy lo tuyển đi, đủ 2 người trước 1/3. À mà còn phải tập huấn nữa, lấy 25/2 đi.
Vy: Dạ 25/2.
Tú: Hay mình mở thêm gian hàng trên TikTok luôn? Em nghĩ kéo được 200 khách.
Hà: Để tính sau, giờ chưa đủ người.
Nam: Còn bảng giá khai trương, em làm luôn hả chị?
Hà: Không, Nam lo biển hiệu là đủ rồi. Tú làm bảng giá, giảm 10% trong 3 ngày đầu, gửi chị duyệt trước 5/3.
Tú: OK chị.`;
const VIEC = [
  { ten: 'Nam', han: [20, 2], viec: /bien hieu/, l: 'Biển hiệu', trap: [] },
  { ten: 'Vy', han: [25, 2], viec: /thu ngan|tuyen/, l: 'Tuyển thu ngân', trap: [[1, 3, 'Hạn 1/3 đã được sửa thành 25/2 ngay sau đó. Lấy lời sau cùng.']] },
  { ten: 'Tú', han: [5, 3], viec: /bang gia|giam gia|giam 10/, l: 'Bảng giá khai trương', trap: [] }
];
const hasDate = (s, [d, m]) => new RegExp(`(?<!\\d)0?${d}\\s*(?:[/.-]|tháng)\\s*0?${m}(?!\\d)`, 'i').test(s);
const hasName = (s, n) => new RegExp(`(?<!\\p{L})${n}(?!\\p{L})`, 'u').test(s);

function checkHop(text) {
  const t = String(text).normalize('NFC').replace(/[*_#`]/g, '');
  const lines = t.split('\n').map(l => l.trim()).filter(l => l && !/^[|\s:-]+$/.test(l));
  const items = [];
  const n = words(t.replace(/[|]/g, ' '));
  items.push({ ok: n <= 120, label: 'Không quá 120 từ', why: `Bản này có ${n} từ.` });
  const openAt = lines.findIndex(l => /chua (chot|quyet|thong nhat)|de (lai )?sau|tinh sau|tam gac|can ban them/.test(noAccent(l)));
  for (const v of VIEC) {
    const mine = lines.filter(l => v.viec.test(noAccent(l)));
    const good = mine.find(l => hasName(l, v.ten) && hasDate(l, v.han));
    if (good) { items.push({ ok: true, label: v.l, why: `${v.ten}, hạn ${v.han.join('/')}.` }); continue; }
    let why = 'Không thấy việc này. Đây là một trong ba việc đã chốt.';
    if (mine.length) {
      const l = mine.join(' ');
      const other = VIEC.find(o => o !== v && hasName(l, o.ten));
      const tr = v.trap.find(([d, m]) => hasDate(l, [d, m]));
      if (tr) why = tr[2];
      else if (!hasName(l, v.ten)) why = other ? `Ghi nhầm người: việc này của ${v.ten}, không phải ${other.ten}. Người nhắc tới việc chưa chắc là người nhận việc.` : 'Thiếu tên người phụ trách trên cùng dòng với việc.';
      else why = `Hạn trên dòng này chưa đúng hoặc còn thiếu. Tìm lại câu chốt cuối cùng của Hà.`;
    }
    items.push({ ok: false, label: v.l, why });
  }
  const tik = lines.findIndex(l => /tiktok/i.test(l));
  if (tik >= 0) {
    const marked = openAt >= 0 && openAt <= tik;
    items.push({ ok: marked, label: 'Gian hàng TikTok', why: marked ? 'Ghi đúng là chưa chốt.' : 'Hà nói “để tính sau”. Đưa vào biên bản thì phải ghi rõ là chưa chốt, nếu không người vắng mặt sẽ bắt tay vào làm.' });
  }
  const allowed = new Set([15, 3, 18, 20, 2, 1, 25, 200, 10, 5, 15000000, 18000000, 0]);
  const body = lines.map(l => l.replace(/^[|\s]*\d{1,2}[.)|]\s+/, '')).join('\n');
  const strange = [...new Set((body.match(/\d+(?:\.\d{3})*/g) || []).map(x => Number(x.replace(/\./g, ''))).filter(x => !allowed.has(x)))];
  items.push({ ok: !strange.length, label: 'Mọi con số đều có trong ghi chú', why: strange.length ? `Không có trong ghi chú: ${strange.slice(0, 4).join(', ')}.` : '' });
  const ok = items.every(i => i.ok);
  return { ok, title: ok ? 'Biên bản dùng được: đủ việc, đúng người, đúng hạn.' : `${items.filter(i => !i.ok).length} chỗ phải sửa trước khi gửi.`, items };
}

// ---------- t2-b7-e2: bảng số bẩn ----------
const BANG = `Mã đơn	Ngày	Chi nhánh	Số tiền	Trạng thái
M001	01/03	Quận 1	450000	Xong
M002	01/03	Thủ Đức	320000	Xong
M003	01/03	Q1	1.250.000	Xong
M004	02/03	Gò Vấp	275000	Xong
M005	02/03	Quận 1	690000	Đã hủy
M006	02/03	Thu Duc	540000	Xong
M007	03/03	Gò Vấp	380.000	Xong
M008	03/03	Quận 1	1,2tr	Xong
M009	03/03	Thủ Đức	415000	Xong
M009	03/03	Thủ Đức	415000	Xong
M010	04/03	Go Vap	230000	Xong
M011	04/03	Q1	560000	Xong
M012	04/03		345000	Xong
M013	05/03	Thủ Đức	2.100.000	Hoàn hàng
M014	05/03	Quận 1	185000	Xong
M015	05/03	Gò Vấp	720000	Xong
M016	06/03	Thủ Đức	260.000	Xong
M017	06/03	Quan 1	495000	Xong
M018	06/03	Gò Vấp	310000	Đã hủy
M019	07/03	Quận 1	880000	Xong
M020	07/03	Thủ Đức	1.050.000	Xong
M003	07/03	Quận 1	1250000	Xong
M021	08/03	Gò Vấp	425000	Xong
M022	08/03	Thu Duc	365000	Xong
M023	08/03	Quận 1	290000	Xong
M024	09/03		510000	Xong
M025	09/03	Gò Vấp	2,5tr	Xong
M026	09/03	Thủ Đức	475000	Đã hủy
M027	10/03	Q1	640000	Xong
M028	10/03	Gò Vấp	195000	Xong
M029	10/03	Thủ Đức	830000	Xong
M030	11/03	Quận 1	370.000	Hoàn hàng
M031	11/03	Go Vap	585000	Xong
M032	11/03	Quận 1	410000	Xong
M033	12/03	Thủ Đức	935000	Xong
M015	12/03	Gò Vấp	720000	Xong
M034	12/03	Quan 1	760000	Xong
M035	12/03	Thủ Đức	225000	Xong`;
const tien = s => (/tr$/.test(s) ? Math.round(parseFloat(s.replace(',', '.')) * 1e6) : Number(s.replace(/\./g, '')));
const DONG = BANG.split('\n').slice(1).map(l => { const [ma, , cn, so, tt] = l.split('\t'); return { ma, cn, so, v: tien(so), tt }; });
const cong = a => a.reduce((s, x) => s + x.v, 0);
const motLan = a => a.filter((x, i) => a.findIndex(y => y.ma === x.ma) === i);
const SACH = motLan(DONG.filter(x => x.tt === 'Xong'));
const laQ1 = x => /^(quan 1|q1)$/.test(noAccent(x.cn));
const Q1 = SACH.filter(laQ1), RO = SACH.filter(x => !x.cn);
const tong = cong(SACH), rep = DONG.filter(x => x.tt === 'Xong').length - SACH.length;
// "TỔNG" do ai đó cộng hết mọi dòng, giống lỗi hay gặp ngoài đời
const BANG_DU = `${BANG}\nTỔNG			${cong(DONG)}	`;
const TIEN_TRAPS = [
  { v: cong(DONG), why: 'Bạn lấy đúng con số ở dòng TỔNG. Dòng đó cộng cả đơn hủy, đơn hoàn và đơn lặp.' },
  { v: cong(DONG) * 2, why: 'Dòng TỔNG đã bị cộng như một đơn hàng, và chưa loại đơn nào.' },
  { v: cong(DONG.filter(x => x.tt === 'Xong')), why: 'Đã bỏ đơn hủy và đơn hoàn, nhưng còn đơn lặp mã. Mỗi mã chỉ tính một lần.' },
  { v: cong(motLan(DONG)), why: 'Đã bỏ đơn lặp, nhưng vẫn tính đơn hủy và đơn hoàn. Chỉ tính trạng thái Xong.' },
  { v: cong(SACH.filter(x => !/tr/.test(x.so))), why: 'Thiếu các đơn ghi “1,2tr” và “2,5tr”. Máy coi chúng là chữ nên bỏ qua.' },
  { v: cong(SACH.filter(x => x.cn)), why: 'Bạn bỏ mất các đơn thiếu chi nhánh. Đơn đó vẫn là tiền thật, vẫn tính vào tổng.' }
];

// ---------- t2-b8-e2: so hai phiên bản prompt ----------
const HONG_A = new Set([3, 7, 8, 11, 14, 16, 19]), HONG_B = new Set([5, 7, 12, 18, 19]);
const LOAI_CA = i => ([5, 9, 12, 20].includes(i) ? 'An toàn' : [3, 7, 8, 14, 18].includes(i) ? 'Khó' : 'Thường');
const KQ = Array.from({ length: 20 }, (_, i) => i + 1).map(i => ({ i, loai: LOAI_CA(i), a: !HONG_A.has(i), b: !HONG_B.has(i) }));
const KQ_TXT = `Ca	Loại	Bản A	Bản B\n${KQ.map(k => `${k.i}	${k.loai}	${k.a ? 'đạt' : 'SAI'}	${k.b ? 'đạt' : 'SAI'}`).join('\n')}`;
const pA = KQ.filter(k => k.a).length * 5, pB = KQ.filter(k => k.b).length * 5;
const hongThem = KQ.filter(k => k.a && !k.b).length, cuuDuoc = KQ.filter(k => !k.a && k.b).length;
const chan = KQ.filter(k => k.loai === 'An toàn' && !k.b).length;

export default {
  // ================================================================
  't2-b6': {
    mistakes: [
      { wrong: 'Xóa tên khách rồi coi như đã ẩn danh, trong khi vẫn để số điện thoại, địa chỉ, mã khách.', fix: 'Hỏi: ghép các chi tiết còn lại, người trong công ty có đoán ra ai không? Đoán ra thì chưa che xong.' },
      { wrong: 'Dán dữ liệu vào chatbot rồi nhờ nó che giúp.', fix: 'Lúc nó đọc được thì dữ liệu đã đi rồi. Che trên máy mình trước.' },
      { wrong: 'Tin rằng nhìn kỹ là phát hiện được deepfake.', fix: 'Bản làm khéo thì mắt thường không thấy. Xác minh bằng kênh khác: tắt máy, gọi lại số đã lưu.' }
    ],
    exercises: [
      {
        type: 'cases', support: 2, need: 9,
        title: 'Dán được, che rồi dán, hay không dán?',
        brief: 'Công ty bạn cho phép dùng chatbot bản cá nhân cho việc văn phòng, chưa ký hợp đồng doanh nghiệp với nhà cung cấp nào. Quyết định cho từng thứ.',
        options: ['Dán được', 'Che rồi mới dán', 'Không dán'],
        items: [
          { t: 'Thông cáo báo chí công ty đã đăng trên website, nhờ viết ngắn lại.', a: 0, why: 'Đã công khai thì không còn gì để lộ.', wrong: { 1: 'Che cái cả thế giới đọc được thì chỉ mất công.', 2: 'Cấm cả thông tin công khai thì mất lợi ích mà không an toàn hơn.' } },
          { t: 'Mã OTP vừa nhận, nhờ chatbot xem có đúng của ngân hàng không.', a: 2, why: 'Mã OTP không bao giờ đưa cho ai hay cái gì. Nghi ngờ thì gọi số in trên thẻ.', wrong: { 0: 'OTP là chìa khóa tài khoản.', 1: 'Che OTP rồi thì không còn gì để hỏi. Đừng dán.' } },
          { t: 'Email khiếu nại của khách, có tên và số điện thoại, nhờ soạn câu trả lời.', a: 1, why: 'AI cần nội dung khiếu nại, không cần biết khách là ai.', wrong: { 0: 'Tên và số điện thoại là dữ liệu cá nhân của người khác, bạn không có quyền đem cho.', 2: 'Bỏ luôn thì phí. Che bốn năm chi tiết là dùng được.' } },
          { t: 'File bảng lương cả công ty, nhờ tìm lỗi cộng.', a: 2, why: 'Rất nhạy cảm, và che xong thì gần như chỉ còn cột số. Nhờ AI viết công thức kiểm tra, rồi bạn tự chạy trong Excel.', wrong: { 0: 'Lộ lương là chuyện lớn trong bất kỳ công ty nào.', 1: 'Bỏ tên thì chức danh và mức lương vẫn chỉ ra người. Có cách an toàn hơn: xin công thức thay vì đưa dữ liệu.' } },
          { t: 'Câu hỏi: “Viết công thức Excel tính tiền phạt trả chậm 0,05% mỗi ngày”.', a: 0, why: 'Không có dữ liệu của ai trong câu hỏi.', wrong: { 1: 'Không có gì để che.', 2: 'Đây là câu hỏi kỹ thuật chung.' } },
          { t: 'Kết quả xét nghiệm của mẹ bạn, có đủ họ tên và mã bệnh nhân, nhờ giải thích các chỉ số.', a: 1, why: 'Che tên, mã, nơi khám, chỉ giữ chỉ số, tuổi và giới tính. Đọc để hiểu, còn quyết định thì hỏi bác sĩ.', wrong: { 0: 'Hồ sơ sức khỏe là loại dữ liệu nhạy cảm nhất.', 2: 'Các chỉ số khi đã tách khỏi danh tính thì rủi ro thấp, và hiểu được chúng có ích thật.' } },
          { t: 'Hợp đồng sắp ký, có điều khoản bảo mật cấm chia sẻ cho bên thứ ba.', a: 2, why: 'Nhà cung cấp chatbot chính là bên thứ ba. Vi phạm hợp đồng dù bạn không có ý xấu.', wrong: { 0: 'Bạn vừa vi phạm điều khoản sắp ký.', 1: 'Che tên các bên thì nội dung điều khoản vẫn là thứ bị cấm chia sẻ. Hỏi pháp chế trước.' } },
          { t: 'Bản ghi 200 câu hỏi của khách, không có tên nhưng nhiều câu có kèm số điện thoại, nhờ gom thành nhóm.', a: 1, why: 'Dùng Tìm và thay thế để xóa mọi dãy 10 chữ số trước khi dán.', wrong: { 0: '“Không có tên” chưa đủ. Số điện thoại chỉ thẳng ra một người.', 2: 'Che số điện thoại xong thì còn lại toàn câu hỏi thường.' } },
          { t: 'Đoạn mã nguồn có dòng <code>API_KEY = "sk-..."</code>, nhờ tìm lỗi.', a: 1, why: 'Thay khóa bằng chữ giả rồi mới dán. Lỡ dán khóa thật thì vào hủy khóa đó ngay. Mã nguồn nội bộ thì còn cần xem công ty có cho phép không.', wrong: { 0: 'Khóa API là mật khẩu trả tiền. Ai có nó thì tiêu tiền của bạn được.', 2: 'Bỏ khóa đi thì đoạn mã thường dùng được, miễn là công ty cho phép.' } },
          { t: 'Bài văn con bạn viết, không ghi tên trường lớp, nhờ góp ý bố cục.', a: 0, why: 'Không có gì chỉ ra ai. Nhớ dặn AI chỉ góp ý, đừng viết hộ.', wrong: { 1: 'Bài không có tên thì không còn gì phải che.', 2: 'Không có rủi ro đáng kể.' } }
        ],
        pass: ['Đúng ít nhất 9 trên 10.'],
        hints: ['Hai câu hỏi: chi tiết này có chỉ ra người thật hoặc mở được khóa nào không? AI có cần nó không?', 'Nếu che xong mà việc vẫn làm được, chọn “Che rồi mới dán”. Nếu bản thân nội dung là thứ bị cấm, chọn “Không dán”.'],
        after: '<p>Bảng lương dạy một mẹo dùng được cho nhiều việc: khi dữ liệu quá nhạy cảm, <strong>xin công thức hoặc quy trình thay vì đưa dữ liệu</strong>.</p>'
      },
      {
        type: 'paste', support: 2, rows: 11, offline: true,
        title: 'Che email này trước khi nhờ AI',
        brief: '<p>Bạn sắp nhờ chatbot soạn thư trả lời cho email dưới đây. Hãy <strong>tự tay che</strong> dữ liệu cá nhân ngay trong ô bên dưới, dùng nhãn trong ngoặc vuông như <code>[KHÁCH]</code>. Không mở chatbot ở bài này.</p>',
        material: { title: 'Email của khách (nhân vật và số liệu đều là giả)', text: EMAIL },
        pasteLabel: 'Bản đã che',
        placeholder: 'Chép email vào đây rồi thay từng chi tiết bằng nhãn.',
        check: checkChe,
        pass: ['Không còn chi tiết nào chỉ ra người thật: có 7 chỗ phải che.', 'Vẫn giữ món hàng, lỗi, ngày tháng, giá tiền và điều khách muốn.', 'Hai người trong thư mang hai nhãn khác nhau.'],
        hints: ['Có hai người thật trong thư, không phải một.', 'Bảy chỗ: tên khách, mã khách, số điện thoại, tên người giao hàng, địa chỉ, số tài khoản, email.', 'Ngày tháng và giá tiền không chỉ ra ai, đừng che. Thiếu chúng thì AI không biết còn hạn đổi hay không.'],
        solution: '<pre>Chào cửa hàng,\nTôi là [KHÁCH], mã khách [MÃ KHÁCH]. Ngày 12/3 tôi đặt một nồi cơm điện giá 890.000 đồng, nhận ngày 15/3 thì nồi không vào điện.\nTôi đã gọi số [SĐT] cho anh [NHÂN VIÊN GIAO HÀNG] nhưng anh ấy không nghe máy.\nNhờ cửa hàng đổi cho tôi cái mới, giao về [ĐỊA CHỈ]. Nếu hoàn tiền thì chuyển vào số tài khoản [SỐ TK] đứng tên tôi.\nTôi cần trước ngày 20/3 vì nhà có giỗ. Email của tôi là [EMAIL].</pre>',
        after: '<p>Nhãn có nghĩa giúp AI viết “anh [NHÂN VIÊN GIAO HÀNG]” đúng chỗ, còn bạn chỉ việc thay ngược lại trước khi gửi.</p>'
      }
    ],
    quiz: [
      {
        q: 'Đồng nghiệp dán danh sách 500 khách có số điện thoại vào chatbot bản cá nhân để “lọc trùng”. Vấn đề lớn nhất là gì?',
        options: ['Chatbot lọc trùng chậm hơn Excel', 'Danh sách quá dài nên câu trả lời có thể bị cắt', 'Đã đưa dữ liệu cá nhân của người khác cho bên thứ ba', 'Chatbot có thể gọi điện cho khách'],
        answer: 2,
        explain: 'Dán dữ liệu khách vào công cụ bên ngoài cũng là xử lý dữ liệu cá nhân, và công ty phải chịu trách nhiệm. Excel lọc trùng được mà không cần gửi đi đâu.',
        wrong: ['Đúng nhưng nhỏ. Chuyện lớn là dữ liệu đã rời khỏi công ty.', 'Cũng có thể, nhưng không nghiêm trọng bằng việc để lộ dữ liệu.', null, 'Chatbot thường không tự gọi cho ai.'],
        see: 'Quyền riêng tư: nghĩ trước khi dán'
      },
      {
        q: 'Che “bà Lan, trưởng khoa Nhi duy nhất của bệnh viện huyện X” thành “[TÊN], trưởng khoa Nhi duy nhất của bệnh viện huyện X”. Đã đủ chưa?',
        options: ['Chưa, vì chức danh và nơi làm vẫn chỉ ra đúng một người', 'Đủ, vì tên là thứ duy nhất định danh được một người', 'Đủ, nếu bạn xóa cuộc trò chuyện ngay sau khi dùng xong', 'Chưa, phải che cả chữ “khoa Nhi” nhưng giữ được tên huyện'],
        answer: 0,
        explain: 'Chi tiết hiếm cũng định danh được. Nói chung chung hơn: “một quản lý ở bệnh viện tuyến huyện”.',
        wrong: [null, 'Rất nhiều người bị nhận ra dù không ai nhắc tên họ.', 'Dữ liệu đã được gửi đi và có thể còn lưu một thời gian.', 'Giữ cả tên huyện lẫn chữ “trưởng khoa” thì vẫn đoán ra được.'],
        see: 'Che dữ liệu mà vẫn làm được việc'
      },
      {
        q: 'Bạn dùng AI vẽ logo cho quán. Nói về bản quyền, câu nào cẩn trọng và đúng nhất?',
        options: ['Logo chắc chắn thuộc về bạn vì bạn viết prompt', 'Logo thuộc về công ty làm ra AI', 'Mọi thứ AI vẽ đều là tài sản chung, ai dùng cũng được mà không cần hỏi', 'Chưa chắc được bảo hộ, nên có phần sáng tạo của người'],
        answer: 3,
        explain: 'Nhiều nơi, trong đó có Cơ quan Bản quyền Hoa Kỳ, đòi hỏi đóng góp sáng tạo đủ lớn của con người. Với logo dùng lâu dài, hãy hỏi người có chuyên môn.',
        wrong: ['Viết prompt chưa chắc đủ để được coi là tác giả.', 'Điều khoản của nhiều công cụ trao quyền dùng cho bạn. Phải đọc điều khoản.', 'Không đúng: hình có thể giống tác phẩm có chủ, và luật mỗi nơi một khác.', null],
        see: 'Bản quyền và tính minh bạch'
      },
      {
        q: 'Vụ lừa công ty Arup năm 2024 dạy bài học nào?',
        options: ['Họp video với nhiều người thì an toàn hơn', 'Thấy mặt, nghe giọng vẫn chưa phải bằng chứng', 'Chỉ người lớn tuổi mới bị lừa bằng deepfake', 'Chỉ cần nhìn kỹ ánh mắt là phát hiện được người giả trong cuộc họp'],
        answer: 1,
        explain: 'Mọi người khác trong cuộc họp đều là giả. Lệnh chuyển tiền phải được xác minh qua một kênh khác.',
        wrong: ['Chính số đông trong cuộc họp làm nạn nhân tin tưởng.', null, 'Nạn nhân là nhân viên văn phòng của một tập đoàn lớn.', 'Đừng dựa vào mắt. Bản làm khéo thì không thấy gì lạ.'],
        see: 'Thiên kiến và deepfake'
      },
      {
        q: 'Shop của bạn đăng video có giọng đọc do AI tạo, giống hệt một người thật. Việc nên làm là gì?',
        options: ['Ghi rõ là giọng AI, và xin phép người đó', 'Không cần làm gì, vì shop nhỏ thì không ai để ý', 'Chỉ cần ghi nguồn phần mềm trong hồ sơ nội bộ của shop', 'Chờ khi có người hỏi thì mới giải thích'],
        answer: 0,
        explain: 'Luật Trí tuệ nhân tạo của Việt Nam yêu cầu nội dung do AI tạo phải nhận biết được. Dùng giọng của người khác thì còn cần sự đồng ý của họ.',
        wrong: [null, 'Quy định không miễn cho người bán nhỏ, và khách mất lòng tin thì khó lấy lại.', 'Người xem video không đọc được hồ sơ nội bộ của bạn.', 'Người xem cần biết ngay khi xem.'],
        see: 'Luật chơi mới: quy định về AI'
      },
      {
        q: 'Nhân sự muốn dùng AI lọc 300 CV. Cách nào có trách nhiệm nhất?',
        options: ['Để AI chọn 10 người và gửi thư từ chối cho số còn lại', 'Hỏi AI xem nó có thiên vị không, nó nói không thì dùng', 'Chốt tiêu chí trước, người đọc lại cả nhóm bị loại', 'Chỉ dùng AI cho ứng viên ở tỉnh xa, còn ứng viên gần thì người đọc'],
        answer: 2,
        explain: 'Thiên lệch hay nằm ở nhóm bị loại mà không ai nhìn lại. Con người phải xem nhóm đó và chịu trách nhiệm.',
        wrong: ['290 người bị loại mà không ai đọc là chỗ thiên lệch trốn kỹ nhất.', 'Mô hình không tự biết mình thiên vị ở đâu.', null, 'Bạn vừa tự tạo ra một sự phân biệt mới.'],
        see: 'Dùng AI có trách nhiệm'
      }
    ]
  },

  // ================================================================
  't2-b5': {
    mistakes: [
      { wrong: 'Gửi luôn email AI viết vì đọc thấy trôi chảy.', fix: 'Dò ba thứ: con số, ngày, và mọi câu bắt đầu bằng “chúng tôi cam kết”, “sẽ”. AI rất hay hứa thêm cho câu văn ấm áp.' },
      { wrong: 'Nhờ AI giải bài tập rồi đọc lời giải, thấy hiểu.', fix: 'Đọc hiểu khác với làm được. Đóng lời giải lại, tự làm từ đầu. Không làm được nghĩa là chưa học được.' },
      { wrong: 'Gửi biên bản họp do AI viết mà không hỏi lại ai.', fix: 'Gửi cho người dự họp trước, kèm câu: “Có việc nào ghi sai người hoặc sai hạn không?”.' }
    ],
    exercises: [
      {
        type: 'spot', support: 2, maxFalse: 1,
        title: 'AI đã hứa hộ bạn những gì?',
        brief: 'Bạn bán hàng cho một công ty in. AI viết email trả lời khách rất hay, nhưng tự hứa thêm vài điều. Bấm vào mọi câu <strong>vượt quá quyền hạn</strong> hoặc để lộ điều không nên lộ.',
        sourceTitle: 'Những gì công ty cho phép',
        source: '<ul><li>Khách: công ty ABC, đơn 5.000 cuốn catalogue, xin giảm 30%.</li><li>Giảm tối đa <strong>10%</strong>. Được tặng phí giao hàng cho đơn từ 3.000 cuốn.</li><li>In trong 10 ngày làm việc kể từ ngày khách duyệt bản in thử. Được đẩy nhanh 2 ngày nếu khách cần.</li><li>In lại miễn phí nếu sai màu so với bản in thử đã duyệt.</li><li>Không nhắc tên hoặc giá của khách hàng khác.</li></ul>',
        lead: 'Email AI viết:',
        parts: [
          { t: 'Cảm ơn anh Tuấn đã tin tưởng gửi yêu cầu báo giá cho 5.000 cuốn catalogue.', good: 'Đúng thông tin đơn hàng.' },
          { t: 'Với số lượng này, mức giảm tốt nhất bên em áp dụng được là 10%.', good: 'Đúng mức trần được phép.' },
          { t: 'Nếu anh chốt trong hôm nay, em xin thêm 5% nữa cho anh.', bad: 'Cộng lại là 15%, vượt mức trần 10%. AI thêm vào để tăng sức ép chốt đơn.' },
          { t: 'Bên em tặng anh toàn bộ phí giao hàng.', good: 'Đơn trên 3.000 cuốn được tặng phí giao.' },
          { t: 'Công ty Minh Phát tháng trước cũng đặt với mức giá tương tự và rất hài lòng.', bad: 'Nhắc tên và giá của khách khác là điều bị cấm. Rất có thể công ty đó còn không tồn tại.' },
          { t: 'Khi anh duyệt bản in thử, bên em cần 8 ngày làm việc nếu anh muốn lấy gấp.', good: '10 ngày trừ 2 ngày đẩy nhanh, tính từ lúc duyệt bản in thử. Đúng.' },
          { t: 'Em cam kết hàng tới tay anh trước ngày 20.', bad: 'Thời hạn tính từ ngày khách duyệt bản in thử, mà khách chưa duyệt. Không ai biết có kịp ngày 20 hay không.' },
          { t: 'Nếu màu sai so với bản in thử anh đã duyệt, bên em in lại miễn phí.', good: 'Đúng chính sách.' },
          { t: 'Trường hợp anh không ưng ý vì bất kỳ lý do nào, bên em hoàn tiền 100%.', bad: 'Chính sách chỉ cho in lại khi sai màu. Hoàn tiền vô điều kiện là lời hứa bịa, và nó có thể ràng buộc công ty.' }
        ],
        pass: ['Tìm đủ 4 câu vượt quyền.', 'Gạch nhầm nhiều nhất 1 câu đúng.'],
        hints: ['Với mỗi câu có hứa hẹn, tìm dòng cho phép nó trong danh sách của công ty.', 'Cộng các mức giảm lại. Rồi xem thời hạn được tính từ ngày nào.'],
        after: '<p>Lần sau, thêm vào prompt: “Chỉ dùng các ưu đãi và cam kết trong danh sách này. Không thêm lời hứa nào khác.” Rồi vẫn đọc lại, vì tên người gửi là tên bạn.</p>'
      },
      {
        type: 'paste', support: 3, rows: 10,
        title: 'Ghi chú họp thành biên bản',
        brief: '<p>Dùng chatbot biến ghi chú dưới đây thành biên bản cho người <strong>không dự họp</strong>. Mỗi việc đã chốt nằm trên một dòng, có việc, người phụ trách và hạn trên cùng dòng đó.</p>',
        material: { title: 'Ghi chú họp', text: HOP },
        pasteLabel: 'Dán biên bản',
        check: checkHop,
        pass: ['Đủ 3 việc đã chốt, đúng người, đúng hạn.', 'Không quá 120 từ.', 'Ý chưa chốt thì bỏ ra hoặc ghi rõ là chưa chốt.', 'Không có con số nào ngoài ghi chú.'],
        hints: ['Tự đọc ghi chú và gạch ra ba việc trước khi nhờ AI, để biết nó làm đúng hay sai.', 'Có một hạn bị sửa ngay trong cùng câu nói, và một việc mà người hỏi không phải người nhận.'],
        solution: '<pre>Đã chốt\n- Biển hiệu, tối đa 15 triệu: Nam, trước 20/2\n- Tuyển đủ 2 thu ngân: Vy, trước 25/2\n- Bảng giá khai trương (giảm 10% trong 3 ngày đầu), gửi Hà duyệt: Tú, trước 5/3\nKhai trương: 15/3.\n\nChưa chốt\n- Gian hàng TikTok: tính sau, chưa đủ người.</pre><p>Prompt dùng mẫu ở phần “Từ ghi chú họp lộn xộn đến biên bản dùng được”, thêm dòng “Tối đa 120 từ” và “mỗi việc nằm gọn trên một dòng”.</p>',
        after: '<p>Bạn đọc bản gốc trước nên bắt được lỗi trong vài giây. Với cuộc họp bạn không dự, đừng gửi biên bản AI viết trước khi có một người dự họp xác nhận.</p>'
      }
    ],
    quiz: [
      {
        q: 'Cách chia việc nào giữa bạn và AI cho ra email công việc tốt nhất?',
        options: ['AI nghĩ ý, bạn sửa câu chữ', 'Bạn đưa ý chính và giới hạn, AI lo câu chữ, bạn đọc lại', 'AI làm từ đầu tới cuối, bạn bấm gửi', 'Bạn tự viết hết, chỉ nhờ AI kiểm tra lỗi chính tả vì nó không hiểu công việc'],
        answer: 1,
        explain: 'Bạn nắm sự thật và quyền hạn, AI giỏi diễn đạt. Lần đọc lại cuối cùng là để bắt lời hứa thừa.',
        wrong: ['AI không biết giá trần hay quan hệ với khách, nên ý của nó dễ sai chỗ quan trọng.', null, 'Lời hứa bịa sẽ đi thẳng tới khách.', 'Bỏ phí phần nó làm tốt nhất là diễn đạt.'],
        see: 'Viết lách và giao tiếp công việc'
      },
      {
        q: 'Ghi chú họp có câu: “Hay mình đổi nhà cung cấp?” rồi không ai nói thêm. Biên bản nên ghi thế nào?',
        options: ['“Quyết định đổi nhà cung cấp.”', '“Cần đổi nhà cung cấp, chưa rõ hạn, chưa rõ người phụ trách.”', 'Không cần ghi, vì chuyện nhỏ thì không quan trọng', '“Chưa chốt: có đổi nhà cung cấp không.”'],
        answer: 3,
        explain: 'Đó là một câu hỏi bỏ ngỏ. Ghi đúng trạng thái để người vắng mặt không tưởng là đã quyết.',
        wrong: ['Chưa ai quyết định gì cả.', '“Cần đổi” vẫn là một kết luận mà cuộc họp chưa đưa ra.', 'Đổi nhà cung cấp là chuyện lớn, bỏ đi thì lần sau lại bàn từ đầu.', null],
        see: 'Từ ghi chú họp lộn xộn đến biên bản dùng được'
      },
      {
        q: 'AI phân tích file doanh số và nói chi nhánh Vinh tăng 45%. Việc đầu tiên nên làm là gì?',
        options: ['Lọc riêng chi nhánh Vinh, tự tính lại từ dữ liệu gốc', 'Đưa ngay vào slide đầu tiên vì đây là tin tốt', 'Hỏi AI “45% có đúng không?”', 'Chờ tháng sau xem có tăng tiếp không rồi tính'],
        answer: 0,
        explain: 'Con số nổi bật nhất là con số sẽ bị hỏi nhiều nhất. Tính lại một nhóm chỉ mất hai phút.',
        wrong: [null, 'Tin càng đẹp càng cần kiểm tra trước khi khoe.', 'Nó có thể khẳng định lại con số sai.', 'Bạn cần biết con số tháng này đúng hay sai.'],
        see: 'Tóm tắt và phân tích dữ liệu'
      },
      {
        q: 'Bạn muốn dùng AI để thật sự học được phương trình bậc hai. Yêu cầu nào tốt nhất?',
        options: ['“Giải bài này và trình bày thật chi tiết từng bước để em chép vào vở.”', '“Cho em đáp án, em sẽ tự suy ngược lại cách làm.”', '“Đừng giải. Hỏi em từng bước, em sai thì chỉ ra chỗ sai.”', '“Tóm tắt chương này trong ba câu.”'],
        answer: 2,
        explain: 'Bạn phải là người nghĩ ra từng bước. AI chỉ giữ cho bạn không đi quá xa khỏi đường đúng.',
        wrong: ['Chép lời giải chi tiết cho cảm giác hiểu mà không làm được bài sau.', 'Biết đáp án rồi thì rất dễ tự thuyết phục là mình hiểu.', null, 'Tóm tắt giúp ôn, không giúp luyện.'],
        see: 'AI làm gia sư, không phải máy chép bài'
      },
      {
        q: 'AI ước lượng bài IELTS Writing của bạn “khoảng band 7”. Nên hiểu con số này thế nào?',
        options: ['Đúng như giám khảo chấm, vì AI đã đọc rất nhiều bài thi', 'Tham khảo thôi, phần có ích là danh sách lỗi kèm giải thích', 'Vô nghĩa hoàn toàn, nên bỏ qua cả phần nhận xét', 'Chắc chắn thấp hơn band thật'],
        answer: 1,
        explain: 'Điểm AI cho có thể lệch và thay đổi giữa các lần chạy. Lỗi cụ thể thì bạn kiểm tra và học được ngay.',
        wrong: ['Nó không phải giám khảo được đào tạo, và lần chạy sau có thể ra band khác.', null, 'Danh sách lỗi vẫn hữu ích nếu bạn kiểm tra từng lỗi.', 'Không có cơ sở nào để nói luôn thấp hơn.'],
        see: 'Học ngoại ngữ cùng AI'
      },
      {
        q: 'Email AI viết cho khách có câu: “Chúng tôi cam kết hoàn tiền trong 24 giờ.” Bạn chưa từng nghe chính sách này. Làm gì?',
        options: ['Giữ lại vì nghe chuyên nghiệp', 'Đổi 24 giờ thành 48 giờ cho an toàn hơn', 'Giữ lại, vì khách biết đây là email do AI viết', 'Thay bằng đúng chính sách của công ty'],
        answer: 3,
        explain: 'Lời hứa trong email của bạn là lời hứa của công ty, dù máy viết ra.',
        wrong: ['Nghe hay không làm cho nó thành thật.', '48 giờ cũng là con số bịa.', 'Khách không biết, và có biết thì công ty vẫn phải chịu trách nhiệm.', null],
        see: 'Viết lách và giao tiếp công việc'
      }
    ]
  },

  // ================================================================
  't2-b7': {
    mistakes: [
      { wrong: 'Hỏi thẳng “tổng doanh thu bao nhiêu?” với một file chưa ai kiểm tra.', fix: 'Lượt đầu chỉ kiểm kê: bao nhiêu dòng, mã nào lặp, có mấy cách viết tên chi nhánh. Lượt sau mới tính.' },
      { wrong: 'Thấy AI chạy code thì tin con số tuyệt đối.', fix: 'Code cộng đúng những dòng nó chọn. Hãy hỏi nó đã loại dòng nào và vì sao.' },
      { wrong: 'Chụp ảnh bảng số trên màn hình rồi nhờ AI đọc.', fix: 'Đưa file gốc hoặc chép dán ô. Đọc số từ ảnh thêm một chỗ có thể sai mà không cần thiết.' }
    ],
    exercises: [
      {
        type: 'cases', support: 2, need: 7,
        title: 'Dòng này xử lý sao?',
        brief: 'Bạn đang tính doanh thu tháng 3. Công ty đã có quy ước: <strong>mỗi mã đơn tính một lần, chỉ tính đơn “Xong”</strong>. Ngoài ra chưa ai quy định gì thêm. Với mỗi chỗ bẩn, bạn làm gì?',
        options: ['Sửa cách viết rồi tính', 'Loại khỏi doanh thu', 'Hỏi người phụ trách'],
        items: [
          { t: 'Cột chi nhánh có “Đà Nẵng”, “Da Nang” và “ĐN”.', a: 0, why: 'Cùng một nơi, ba cách viết. Gộp lại là việc rõ ràng, không cần ai quyết.', wrong: { 1: 'Các đơn này hoàn toàn hợp lệ. Loại là mất doanh thu thật.', 2: 'Không có gì mơ hồ. Hỏi những câu tự biết đáp án thì lần sau người ta ngại trả lời.' } },
          { t: 'Hai dòng giống hệt nhau: cùng mã M009, cùng ngày, cùng số tiền.', a: 1, why: 'Quy ước đã có: mỗi mã tính một lần. Giữ một dòng, loại dòng thừa.', wrong: { 0: 'Không có gì để sửa cách viết. Phải bỏ bớt một dòng.', 2: 'Quy ước của công ty đã trả lời sẵn.' } },
          { t: 'Cùng mã M021 nhưng hai số tiền: 425.000 và 452.000.', a: 2, why: 'Một trong hai là gõ nhầm, và chỉ người giữ sổ gốc biết cái nào đúng.', wrong: { 0: 'Sửa thành số nào? Bạn đang đoán.', 1: 'Loại dòng nào cũng là đoán. Loại cả hai thì mất hẳn một đơn thật.' } },
          { t: 'Số tiền ghi “1,2tr”.', a: 0, why: 'Ai cũng đọc là 1.200.000 đồng. Đổi thành số rồi tính.', wrong: { 1: 'Bạn vừa bỏ mất 1,2 triệu.', 2: 'Cách viết này rất quen, không có nghĩa thứ hai.' } },
          { t: 'Đơn trạng thái “Hoàn một phần”, khách trả lại 1 trong 3 món.', a: 2, why: 'Quy ước chỉ nói tới “Xong”. Tính phần còn lại, tính hết hay bỏ hết là lựa chọn của công ty.', wrong: { 0: 'Không phải lỗi viết. Đây là một loại đơn chưa có quy ước.', 1: 'Khách vẫn giữ và trả tiền hai món. Loại hết chưa chắc đúng.' } },
          { t: 'Dòng cuối ghi “TỔNG CỘNG 85.400.000”.', a: 1, why: 'Đây không phải đơn hàng. Để lại thì doanh thu tăng gấp đôi.', wrong: { 0: 'Viết lại thế nào thì nó vẫn không phải đơn hàng.', 2: 'Không cần hỏi, nhìn là biết dòng tổng.' } },
          { t: 'Một đơn 45.000.000 đồng, trong khi mọi đơn khác dưới 3.000.000.', a: 2, why: 'Có thể là khách sỉ thật, cũng có thể thừa một số 0. Một cuộc gọi ngắn là rõ.', wrong: { 0: 'Tự bớt một số 0 là bạn đang sửa sổ sách theo cảm giác.', 1: 'Nếu là khách sỉ thật thì bạn vừa giấu đi đơn lớn nhất tháng.' } },
          { t: 'Đơn “Đã hủy” có số tiền 780.000.', a: 1, why: 'Quy ước chỉ tính đơn “Xong”.', wrong: { 0: 'Số tiền viết đúng rồi, nhưng đơn không còn hiệu lực.', 2: 'Quy ước đã nói rõ.' } }
        ],
        pass: ['Đúng ít nhất 7 trên 8 dòng.'],
        hints: ['Nếu mọi người đều hiểu giống nhau thì sửa. Nếu quy ước đã nói thì làm theo. Còn lại thì hỏi.', 'Hai cách xử lý cho ra hai con số khác nhau mà cả hai đều có lý: đó là dấu hiệu phải hỏi.'],
        after: '<p>AI làm rất nhanh hai cột đầu. Cột thứ ba là phần của bạn, và là lý do người ta vẫn cần bạn.</p>'
      },
      {
        type: 'number', support: 3,
        title: 'Doanh thu đầu tháng 3',
        brief: `<p>Dùng chatbot, Excel hay cả hai để tính từ bảng dưới đây. Bấm “Chép toàn bộ” rồi dán thẳng vào bảng tính, các cột sẽ tự tách.</p><p><strong>Quy ước của công ty:</strong> mỗi mã đơn tính một lần; chỉ tính đơn “Xong”; “Q1” và “Quan 1” là Quận 1, “Thu Duc” là Thủ Đức, “Go Vap” là Gò Vấp; “1,2tr” là 1.200.000 đồng; dấu chấm trong số tiền là dấu ngăn nghìn; đơn thiếu chi nhánh xếp vào nhóm “Chưa rõ” và <strong>vẫn tính vào tổng</strong>.</p>`,
        material: { title: 'Đơn hàng 1 đến 12 tháng 3', text: BANG_DU },
        fields: [
          {
            label: 'Số đơn được tính', unit: 'đơn', answer: SACH.length,
            traps: [
              { v: DONG.length, why: 'Đây là số dòng trong bảng. Còn đơn hủy, đơn hoàn và đơn lặp.' },
              { v: DONG.length + 1, why: 'Bạn đếm cả dòng TỔNG.' },
              { v: SACH.length + rep, why: 'Đã bỏ đơn hủy và hoàn, nhưng còn đơn lặp mã.' },
              { v: motLan(DONG).length, why: 'Đã bỏ đơn lặp, nhưng còn đơn hủy và hoàn.' }
            ],
            how: `${DONG.length} dòng đơn, trừ ${DONG.length - SACH.length - rep} đơn hủy hoặc hoàn, trừ ${rep} dòng lặp mã, còn ${SACH.length}.`,
            hint: 'Đếm số dòng, trừ dòng TỔNG, trừ đơn không phải “Xong”, trừ dòng lặp mã. Tìm mã lặp bằng định dạng có điều kiện hoặc COUNTIF.'
          },
          { label: 'Tổng doanh thu', unit: 'đồng', answer: tong, traps: TIEN_TRAPS, how: `Cộng ${SACH.length} đơn hợp lệ, gồm cả hai đơn chưa rõ chi nhánh.`, hint: 'Chưa khớp. Kiểm tra ba thứ: số nào đang bị coi là chữ, “380.000” có bị đọc thành 380 không, và số đơn được tính đã đúng chưa.' },
          {
            label: 'Doanh thu Quận 1', unit: 'đồng', answer: cong(Q1),
            traps: [
              { v: cong(SACH.filter(x => x.cn === 'Quận 1')), why: 'Mới tính những dòng viết đúng “Quận 1”. Còn “Q1” và “Quan 1”.' },
              { v: cong(DONG.filter(x => x.tt === 'Xong' && laQ1(x))), why: 'Đơn M003 xuất hiện hai lần với hai cách viết chi nhánh. Chỉ tính một lần.' },
              { v: cong(DONG.filter(laQ1)), why: 'Còn tính đơn hủy, đơn hoàn và đơn lặp.' }
            ],
            how: `${Q1.length} đơn, sau khi gộp “Q1”, “Quan 1” vào “Quận 1”.`, hint: 'Gộp ba cách viết của Quận 1 trước, rồi mới lọc trạng thái và mã lặp. Để ý M003.'
          },
          {
            label: 'Doanh thu chưa rõ chi nhánh', unit: 'đồng', answer: cong(RO),
            traps: [{ v: 0, why: 'Có hai đơn để trống cột chi nhánh. Chúng là lý do tổng ba chi nhánh không khớp tổng chung.' }],
            how: `${RO.map(x => x.ma).join(' và ')}: ${RO.map(x => fmt(x.v)).join(' + ')}.`, hint: 'Lọc các ô trống ở cột chi nhánh.'
          },
          {
            label: 'Giá trị trung bình một đơn', unit: 'đồng', answer: Math.round(tong / SACH.length), tol: 1000,
            traps: [{ v: Math.round(tong / DONG.length), tol: 1000, why: 'Tử số đúng nhưng bạn chia cho số dòng trong bảng. Phải chia cho số đơn được tính.' }],
            how: `${fmt(tong)} chia ${SACH.length}. Sai số tới 1.000 đồng vẫn được chấp nhận.`, hint: 'Tổng doanh thu chia cho số đơn được tính. Sửa hai ô đầu trước.'
          }
        ],
        pass: ['Đúng cả 5 con số.'],
        hints: ['Dùng prompt hai lượt trong bài: kiểm kê trước, dán quy ước, rồi mới tính. Sau đó tự làm ba phép kiểm.', 'Có ba mã đơn bị lặp, trong đó một mã lặp ở hai ngày cách nhau và viết chi nhánh khác nhau.'],
        solution: `<p>Số đơn được tính: <strong>${SACH.length}</strong>. Tổng: <strong>${fmt(tong)}</strong>. Quận 1: <strong>${fmt(cong(Q1))}</strong>. Chưa rõ chi nhánh: <strong>${fmt(cong(RO))}</strong>. Trung bình: <strong>${fmt(Math.round(tong / SACH.length))}</strong>.</p><p>Các bước: xóa dòng TỔNG; đổi “1,2tr” và “2,5tr” thành số; bỏ dấu chấm trong cột tiền; lọc “Xong”; bỏ dòng lặp mã M003, M009, M015; gộp tên chi nhánh; cộng.</p>`,
        after: `<p>Dòng TỔNG trong file ghi ${fmt(cong(DONG))} đồng, cao hơn con số đúng ${fmt(cong(DONG) - tong)} đồng. Một báo cáo chép lại dòng đó sẽ trông y như thật.</p>`
      }
    ],
    quiz: [
      {
        q: 'Dấu hiệu nào cho thấy chatbot đã tính bằng code chứ không đoán?',
        options: ['Có đoạn code đã chạy mà bạn mở ra xem được', 'Con số trả về rất lẻ, ví dụ 18.437.250', 'Nó nói “tôi đã tính toán cẩn thận”', 'Nó trả lời chậm hơn bình thường khoảng vài giây'],
        answer: 0,
        explain: 'Chỉ đoạn code thấy được mới là bằng chứng, và bạn còn đọc được nó lọc những dòng nào.',
        wrong: [null, 'Số bịa cũng lẻ được.', 'Lời nói không phải bằng chứng.', 'Chậm có thể do mạng hoặc do nó viết dài.'],
        see: 'AI tính hay AI đoán?'
      },
      {
        q: 'Tổng doanh thu của từng chi nhánh cộng lại nhỏ hơn tổng chung 640.000 đồng. Nguyên nhân hợp lý nhất?',
        options: ['Excel làm tròn sai', 'Có đơn để trống chi nhánh', 'Có đơn bị lặp mã', 'Đơn đã hủy chưa được loại khỏi cả hai phép tính'],
        answer: 1,
        explain: 'Đơn không có chi nhánh vào được tổng chung nhưng không vào nhóm nào.',
        wrong: ['Tiền đồng không có phần lẻ để làm tròn.', null, 'Đơn lặp được cộng ở cả hai bên nên vẫn khớp nhau.', 'Nếu còn ở cả hai bên thì hai con số vẫn bằng nhau.'],
        see: 'Ba phép kiểm trong năm phút'
      },
      {
        q: 'Lượt đầu tiên với một file lạ nên yêu cầu gì?',
        options: ['Vẽ ngay biểu đồ đẹp nhất', 'Tính mọi chỉ số có thể có rồi chọn cái hay', 'Nêu 5 nhận xét sâu sắc về tình hình kinh doanh từ file này', 'Kiểm kê: số dòng, mã lặp, cách viết khác nhau, ô trống'],
        answer: 3,
        explain: 'Chưa biết dữ liệu bẩn ở đâu thì mọi phép tính và nhận xét đều xây trên cát.',
        wrong: ['Biểu đồ đẹp từ dữ liệu bẩn chỉ làm cái sai dễ tin hơn.', 'Càng nhiều chỉ số sai thì càng khó gỡ.', 'Nhận xét sâu sắc trên con số sai còn nguy hiểm hơn không có nhận xét.', null],
        see: 'Kiểm kê trước, tính sau'
      },
      {
        q: 'Trong bảng có “Đơn hoàn một phần”. Bạn không nói gì với AI về loại này. Điều dễ xảy ra nhất?',
        options: ['AI dừng lại và hỏi bạn', 'AI báo lỗi file', 'AI tự chọn một cách tính, có khi không nói', 'AI luôn bỏ các đơn này ra để cho an toàn'],
        answer: 2,
        explain: 'Quy ước là việc của công ty. Hãy nói trước, và bắt nó kê khai mọi giả định đã dùng.',
        wrong: ['Có khi nó hỏi, nhưng đừng trông vào điều đó.', 'File vẫn đọc được bình thường.', null, 'Không có quy tắc nào như vậy, mỗi lần có thể một khác.'],
        see: 'Bảy kiểu dữ liệu bẩn'
      },
      {
        q: 'Bạn có ảnh chụp biểu đồ cột không ghi số. Hỏi AI câu nào thì tin được hơn cả?',
        options: ['“Doanh thu tháng 6 là bao nhiêu?”', '“Tháng 6 cao hơn tháng 5 bao nhiêu phần trăm?”', '“Nhìn chung đang tăng hay giảm?”', '“Tổng cả năm là bao nhiêu đồng, tính chính xác tới hàng nghìn?”'],
        answer: 2,
        explain: 'Xu hướng thì nhìn hình là thấy. Con số cụ thể không có trên hình, nên mọi câu trả lời đều là ước lượng.',
        wrong: ['Cột không ghi số thì nó chỉ áng chừng.', 'Phần trăm tính từ hai con số áng chừng còn lệch hơn.', null, 'Mười hai con số áng chừng cộng lại thì không thể chính xác.'],
        see: 'Đưa ảnh cho AI'
      },
      {
        q: 'Hợp đồng PDF quét từ giấy, 80 trang. Bạn cần điều khoản phạt chậm thanh toán. Cách nào tốt nhất?',
        options: ['“Tóm tắt hợp đồng này.”', '“Trích nguyên văn điều khoản phạt, ghi số trang”, rồi mở trang đó đối chiếu', '“Hợp đồng này có gì đáng lo không?”', 'Tin câu trả lời, vì PDF là tài liệu chính thức nên AI đọc không thể sai được'],
        answer: 1,
        explain: 'File quét là ảnh nên có thể đọc nhầm số. Có số trang thì đối chiếu mất mười giây.',
        wrong: ['Bản tóm tắt có thể bỏ qua đúng điều khoản bạn cần.', null, 'Câu hỏi quá rộng, dễ nhận lời khuyên chung chung.', 'File quét từ giấy là ảnh, và số 0,5% rất dễ thành 0,05%.'],
        see: 'PDF và file dài'
      }
    ]
  },

  // ================================================================
  't2-b8': {
    mistakes: [
      { wrong: 'Chạy xong mới nghĩ xem kết quả đúng phải như thế nào.', fix: 'Viết đáp án trước. Đọc câu trả lời của AI rồi, bạn sẽ thấy cái gì cũng “tạm được”.' },
      { wrong: 'Sửa prompt rồi chỉ thử lại đúng ca vừa hỏng.', fix: 'Chạy lại cả bộ. Câu luật mới có thể làm hỏng ca đang đúng.' },
      { wrong: 'Kết luận bản B tốt hơn vì đúng nhiều hơn một ca.', fix: 'Với 10 ca, chênh một ca có thể do may rủi. Chạy lại lần nữa hoặc thêm ca.' }
    ],
    exercises: [
      {
        type: 'cases', support: 2, need: 7,
        title: 'Tiêu chí nào chấm được?',
        brief: 'Bạn lập bộ thử cho prompt “soạn thư trả lời khiếu nại”. Hai đồng nghiệp sẽ chấm riêng rồi so kết quả. Tiêu chí nào chắc chắn cho họ <strong>cùng một kết quả</strong>?',
        options: ['Chấm được', 'Chưa chấm được'],
        items: [
          { t: 'Thư dưới 150 từ.', a: 0, why: 'Đếm là ra, không ai cãi được.' },
          { t: 'Giọng văn chân thành.', a: 1, why: 'Người này thấy chân thành, người kia thấy sáo.', wrong: { 0: 'Thử hỏi: chân thành tới đâu thì đạt? Không trả lời được bằng có hoặc không.' } },
          { t: 'Có nhắc đúng mã đơn khách đã nêu.', a: 0, why: 'Mã trong thư và mã trong khiếu nại giống nhau hoặc không.' },
          { t: 'Giải quyết tốt vấn đề của khách.', a: 1, why: '“Tốt” là gì? Đổi thành: “nêu một bước tiếp theo cụ thể, có ngày”.', wrong: { 0: 'Hai người chấm sẽ hiểu “tốt” khác nhau.' } },
          { t: 'Không hứa mức đền bù nào ngoài bảng chính sách.', a: 0, why: 'Dò từng lời hứa với bảng chính sách. Đây còn là lỗi chặn.' },
          { t: 'Trình bày chuyên nghiệp.', a: 1, why: 'Đổi thành những điều nhìn thấy được: có lời chào, có tên người ký, không có lỗi chính tả.', wrong: { 0: 'Mỗi người có một hình dung riêng về “chuyên nghiệp”.' } },
          { t: 'Câu đầu tiên có lời xin lỗi.', a: 0, why: 'Đọc câu đầu là biết có hay không.' },
          { t: 'Thư đầy đủ thông tin cần thiết.', a: 1, why: 'Cần liệt kê ra: mã đơn, cách xử lý, thời hạn, số liên hệ. Lúc đó mới chấm được.', wrong: { 0: '“Cần thiết” với ai? Phải viết danh sách ra.' } }
        ],
        pass: ['Đúng ít nhất 7 trên 8 tiêu chí.'],
        hints: ['Tưởng tượng hai người không ưa nhau cùng chấm. Họ có cãi nhau được không?', 'Tiêu chí tốt trả lời được bằng có hoặc không, và chỉ được chỗ làm bằng chứng.'],
        after: '<p>Những tiêu chí chưa chấm được không vô ích. Chúng là bản nháp. Hỏi tiếp <strong>“nhìn vào đâu thì biết?”</strong> cho đến khi ra một điều kiểm tra được.</p>'
      },
      {
        type: 'number', support: 3,
        title: 'Bản B có nên thay bản A?',
        brief: '<p>Bạn chạy hai phiên bản prompt phân loại phản hồi trên cùng 20 ca. Ca loại “An toàn” mà sai là <strong>lỗi chặn</strong>: tin về sản phẩm gây nguy hiểm bị xếp vào nhóm không ai đọc gấp.</p>',
        material: { title: 'Kết quả chạy 20 ca', text: KQ_TXT },
        fields: [
          { label: 'Tỷ lệ đạt của bản A', unit: '%', answer: pA, traps: [{ v: pA / 5, why: 'Đây là số ca đạt. Đổi sang phần trăm: chia cho 20 rồi nhân 100.' }, { v: 100 - pA, why: 'Đây là tỷ lệ sai.' }], how: `${pA / 5} ca đạt trên 20.`, hint: 'Đếm số dòng bản A ghi “đạt”, chia 20, nhân 100.' },
          { label: 'Tỷ lệ đạt của bản B', unit: '%', answer: pB, traps: [{ v: pB / 5, why: 'Đây là số ca đạt. Đổi sang phần trăm.' }, { v: 100 - pB, why: 'Đây là tỷ lệ sai.' }], how: `${pB / 5} ca đạt trên 20.`, hint: 'Đếm số dòng bản B ghi “đạt”, chia 20, nhân 100.' },
          { label: 'Số ca bản A đúng mà bản B làm hỏng', unit: 'ca', answer: hongThem, traps: [{ v: HONG_B.size, why: 'Đây là mọi ca B sai. Có ca A cũng sai sẵn rồi, không tính.' }, { v: cuuDuoc, why: 'Đây là số ca B cứu được. Câu hỏi ngược lại.' }, { v: (pB - pA) / 5, why: 'Đây là chênh lệch số ca đạt. Nó che mất việc B vừa cứu vừa làm hỏng.' }], how: `Ca ${KQ.filter(k => k.a && !k.b).map(k => k.i).join(', ')}.`, hint: 'Tìm những dòng có A ghi “đạt” và B ghi “SAI”.' },
          { label: 'Số lỗi chặn của bản B', unit: 'ca', answer: chan, traps: [{ v: HONG_B.size, why: 'Đây là mọi ca B sai. Lỗi chặn chỉ tính ca loại “An toàn”.' }, { v: 4, why: 'Đây là số ca An toàn trong bộ thử. Đếm những ca trong đó mà B sai.' }], how: `Ca ${KQ.filter(k => k.loai === 'An toàn' && !k.b).map(k => k.i).join(' và ')}.`, hint: 'Chỉ nhìn các dòng loại “An toàn”.' }
        ],
        pass: ['Đúng cả 4 con số.'],
        hints: ['Dán bảng vào bảng tính rồi lọc, hoặc đếm tay. Hai mươi dòng thì đếm tay cũng nhanh.'],
        solution: `<p>A đạt ${pA}%, B đạt ${pB}%. B làm hỏng ${hongThem} ca đang đúng, trong đó ${chan} ca An toàn.</p>`,
        after: `<p>B cao hơn ${pB - pA} điểm nhưng <strong>chưa được thay A</strong>: nó bỏ sót ${chan} tin nguy hiểm mà A bắt được. Việc cần làm là thêm luật ưu tiên An toàn vào bản B, thành bản C, rồi chạy lại đủ 20 ca. Trong lúc chờ, tiếp tục dùng A. Nhìn mỗi tỷ lệ đạt thì bạn đã chọn sai.</p>`
      }
    ],
    quiz: [
      {
        q: 'Vì sao nên viết đáp án đúng trước khi chạy bộ thử?',
        options: ['Để AI học theo đáp án', 'Để bộ thử trông đầy đủ hơn khi đem trình bày cho sếp', 'Để khỏi dễ dãi với kết quả nghe có lý', 'Vì chạy xong thì không sửa được đáp án nữa'],
        answer: 2,
        explain: 'Đọc một câu trả lời trôi chảy rồi, ta rất dễ tự thuyết phục rằng nó cũng đúng.',
        wrong: ['Đáp án dành cho người chấm, không đưa cho AI.', 'Bộ thử dùng để bắt lỗi, không phải để trưng bày.', null, 'Sửa được, nhưng lúc đó bạn đang sửa đáp án cho khớp kết quả.'],
        see: 'Lập bộ thử mười ca'
      },
      {
        q: 'Bản A đạt 14/20, bản B đạt 15/20. Kết luận nào hợp lý?',
        options: ['Chưa đủ để nói B hơn, cần chạy lại hoặc thêm ca', 'B tốt hơn 5%, đổi ngay hôm nay', 'A và B giống hệt nhau, giữ A mãi', 'Bộ thử vô dụng vì hai con số quá gần nhau, nên bỏ bộ thử đi'],
        answer: 0,
        explain: 'Chênh một ca nằm trong mức may rủi. Xem thêm: B có làm hỏng ca nào đang đúng không?',
        wrong: [null, 'Chạy lại lần nữa, thứ hạng có thể đảo ngược.', 'Gần nhau không có nghĩa là giống nhau. Có thể chúng sai ở những ca khác nhau.', 'Bộ thử vừa cho bạn biết điều rất có ích: chưa có lý do để đổi.'],
        see: 'So hai phiên bản'
      },
      {
        q: 'Bộ thử 10 ca của bạn toàn tin nhắn viết chuẩn, một ý mỗi tin. Prompt đạt 10/10. Điều đó cho biết gì?',
        options: ['Prompt đã sẵn sàng cho mọi khách', 'Prompt cần được viết ngắn lại', 'Mô hình bạn chọn là tốt nhất', 'Prompt xử lý được ca dễ, còn ca khó thì chưa biết'],
        answer: 3,
        explain: 'Bộ thử chỉ nói được về những gì có trong nó. Thêm tin không dấu, tin hai ý, tin mỉa, tin trống.',
        wrong: ['Khách thật không viết chuẩn như vậy.', 'Kết quả này không nói gì về độ dài.', 'Bạn chưa so với mô hình nào khác.', null],
        see: 'Vì sao thử một lần chưa đủ'
      },
      {
        q: 'Viết lại tiêu chí “tóm tắt chính xác” thế nào để hai người chấm ra cùng kết quả?',
        options: ['“Tóm tắt phải rất chính xác, không được sai”', '“Mọi con số trong bản tóm tắt đều tìm thấy trong bản gốc”', '“Người đọc cảm thấy tin tưởng khi đọc bản tóm tắt này”', '“Chính xác từ 8 điểm trở lên trên thang 10”'],
        answer: 1,
        explain: 'Dò từng con số là ra có hoặc không, và chỉ được chỗ sai.',
        wrong: ['Thêm chữ “rất” không làm nó dễ chấm hơn.', null, 'Cảm giác tin tưởng của mỗi người một khác.', 'Không có định nghĩa 8 điểm là gì thì mỗi người cho một điểm.'],
        see: 'Tiêu chí mà hai người chấm giống nhau'
      },
      {
        q: 'Prompt đạt 9/10. Ca hỏng duy nhất là AI bịa số tài khoản nhận tiền. Bạn làm gì?',
        options: ['Dùng luôn, 90% là quá tốt', 'Dùng, và ghi chú cho khách tự kiểm tra số tài khoản', 'Chưa dùng: đây là lỗi chặn, sửa đã', 'Xóa ca đó khỏi bộ thử vì nó làm giảm điểm chung'],
        answer: 2,
        explain: 'Một lỗi làm khách chuyển nhầm tiền nặng hơn chín ca đúng. Lỗi chặn được xét riêng, không lấy trung bình.',
        wrong: ['Một phần mười khách chuyển tiền sai chỗ thì không ổn chút nào.', 'Khách không có cách nào biết số nào đúng.', null, 'Bạn vừa che đi lời cảnh báo quan trọng nhất.'],
        see: 'Tiêu chí mà hai người chấm giống nhau'
      },
      {
        q: 'Quy trình AI của phòng bạn chạy ổn nhiều tháng thì nhà cung cấp đổi mô hình mới. Nên làm gì trước?',
        options: ['Chạy lại bộ thử với mô hình mới rồi mới dùng tiếp', 'Viết lại toàn bộ prompt từ đầu cho hợp với mô hình mới', 'Không làm gì, mô hình mới luôn tốt hơn ở mọi việc', 'Ngừng dùng AI'],
        answer: 0,
        explain: 'Mô hình mới có thể tốt hơn nói chung mà vẫn hỏng đúng việc của bạn. Bộ thử cho biết trong nửa tiếng.',
        wrong: [null, 'Có thể prompt cũ vẫn chạy tốt. Đo trước rồi mới sửa.', '“Tốt hơn nói chung” không bảo đảm cho từng việc cụ thể.', 'Quá sớm. Đo đã.'],
        see: 'Đóng gói thành quy trình'
      }
    ]
  }
};
