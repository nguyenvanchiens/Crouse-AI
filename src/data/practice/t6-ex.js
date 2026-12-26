// Chương 3: 20 bài tập Python. Mỗi `tests` viết bằng các hàm trong src/py/khung.py.
// scripts/test-python.mjs chạy lời giải mẫu, code khởi đầu và các bài làm sai trong samples.js.
const py = String.raw;

export default {
  't6-b1': [
    {
      type: 'python', support: 1, lines: 8,
      title: 'Hóa đơn ba ly cà phê',
      brief: '<p>Tính tiền cho hóa đơn: 3 ly, mỗi ly 45.000 đồng, thuế 8%. Tạo ba biến <code>tam_tinh</code>, <code>thue</code> và <code>tong</code>. Hãy <strong>tính từ</strong> <code>gia</code> và <code>so_luong</code>, đừng gõ thẳng kết quả.</p>',
      demo: '<p>Mẫu cho bài gần giống: tiền công 6 giờ, mỗi giờ 30.000, thưởng 10%.</p><pre>gio = 6\nluong_gio = 30000\ncong = gio * luong_gio\nthuong = cong * 0.10\nnhan = cong + thuong\nprint(nhan)   # 198000.0</pre>',
      starter: py`gia = 45000
so_luong = 3

# Viết tiếp từ đây
tam_tinh = 0
thue = 0
tong = 0

print(tong)
`,
      solution: py`gia = 45000
so_luong = 3

tam_tinh = gia * so_luong
thue = tam_tinh * 0.08
tong = tam_tinh + thue

print(tong)
`,
      tests: py`
@ca("tam_tinh là tiền trước thuế")
def _():
    v = lay("tam_tinh", "biến")
    if not gan(v, 135000): hong(f"tam_tinh đang là {v}. Giá mỗi ly nhân số ly phải ra 135000.")

@ca("thue là 8% của tạm tính")
def _():
    v = lay("thue", "biến")
    if gan(v, 1080000): hong("Bạn đang nhân với 8, tức là 800%. 8% viết là 0.08.")
    if not gan(v, 10800, 0.01): hong(f"thue đang là {v}. 8% của 135000 là 10800.")

@ca("tong là tạm tính cộng thuế")
def _():
    v = lay("tong", "biến")
    if not gan(v, 145800, 0.01): hong(f"tong đang là {v}, phải là 145800.")

@ca("Đổi giá và số ly thì kết quả đổi theo")
def _():
    m = re.sub(r"^gia\s*=.*$", "gia = 20000", nguon, flags=re.M)
    m = re.sub(r"^so_luong\s*=.*$", "so_luong = 5", m, flags=re.M)
    k = {}
    exec(m, k)
    if not gan(k.get("tong"), 108000, 0.01): hong(f"Khi giá là 20000 và mua 5 ly, tong phải là 108000 nhưng ra {k.get('tong')}. Có lẽ bạn gõ thẳng một con số thay vì tính từ biến.")
`,
      pass: ['Ba biến đúng giá trị.', 'Đổi giá hoặc số ly thì tổng tự đổi theo.'],
      hints: ['<code>tam_tinh = gia * so_luong</code>', 'Thuế 8% là <code>tam_tinh * 0.08</code>. Python dùng dấu chấm cho số thập phân.'],
      after: '<p>Máy tính số thập phân bằng hệ nhị phân nên đôi khi ra kiểu 145800.00000000001. Đó không phải lỗi của bạn. Khi in cho người xem, dùng <code>round(tong)</code>.</p>'
    },
    {
      type: 'python', support: 2, lines: 8,
      title: 'Câu tóm tắt đơn hàng',
      brief: '<p>In ra đúng một dòng: <code>Lan mua 3 áo, tổng 1.350.000 đồng</code>. Dùng f-string và các biến có sẵn. Số tiền có dấu chấm ngăn nghìn.</p>',
      starter: py`ten = "Lan"
so_luong = 3
mon = "áo"
tong = 1350000

print("...")
`,
      solution: py`ten = "Lan"
so_luong = 3
mon = "áo"
tong = 1350000

tien = f"{tong:,}".replace(",", ".")
print(f"{ten} mua {so_luong} {mon}, tổng {tien} đồng")
`,
      tests: py`
@ca("In đúng câu yêu cầu")
def _():
    mong = "Lan mua 3 áo, tổng 1.350.000 đồng"
    if not dong_ra: hong("Chương trình chưa in gì.")
    d = dong_ra[-1]
    if d == mong: return
    if "{" in d: hong("Dấu ngoặc nhọn còn nguyên trong kết quả. Bạn quên chữ f trước dấu nháy.")
    if "1350000" in d: hong("Số tiền chưa có dấu ngăn nghìn. Dùng :, trong ngoặc nhọn rồi đổi dấu phẩy thành dấu chấm.")
    if "1,350,000" in d: hong("Dấu ngăn nghìn đang là dấu phẩy. Thêm .replace(\",\", \".\") cho phần số tiền.")
    if "áo." in d: hong("Dấu phẩy sau chữ áo cũng bị đổi thành dấu chấm. Chỉ replace trên phần số tiền, không phải cả câu.")
    hong(f"Bạn in: {d}")

@ca("Dùng biến chứ không gõ sẵn cả câu")
def _():
    m = re.sub(r"^ten\s*=.*$", "ten = 'Dũng'", nguon, flags=re.M)
    m = re.sub(r"^tong\s*=.*$", "tong = 90000", m, flags=re.M)
    import io, contextlib
    b = io.StringIO()
    with contextlib.redirect_stdout(b): exec(m, {})
    if "Dũng mua 3 áo, tổng 90.000 đồng" not in b.getvalue(): hong(f"Đổi khách thành Dũng và tổng thành 90000 thì in ra: {b.getvalue().strip()[:80]}")
`,
      pass: ['Dòng in ra đúng từng ký tự.', 'Đổi tên khách hoặc số tiền thì câu tự đổi.'],
      hints: ['Làm phần tiền riêng trước: <code>tien = f"{tong:,}"</code> cho ra <code>1,350,000</code>.', 'Rồi <code>.replace(",", ".")</code> trên riêng biến <code>tien</code>, sau đó mới ghép vào câu.'],
      after: '<p>Tách phần khó thành một biến riêng rồi mới ghép. Cả câu dồn vào một dòng thì khó thấy sai ở đâu.</p>'
    },
    {
      type: 'python', support: 2, lines: 9,
      title: 'Sửa đoạn code đang hỏng',
      brief: '<p>Đoạn này có <strong>4 lỗi</strong>: ba lỗi làm chương trình dừng, một lỗi chạy được mà tính sai. Chạy, đọc thông báo, sửa từng lỗi một. Kết quả đúng: khách mua 4 vé, mỗi vé 80.000 đồng, giảm 10%, phải trả 288.000 đồng.</p>',
      starter: py`gia_ve = "80000"
so_ve = 4
tong = gia_ve * so_ve
giam = tong * 10
phai_tra = tong - giamm
print("Phải trả:", phai_tra
`,
      solution: py`gia_ve = 80000
so_ve = 4
tong = gia_ve * so_ve
giam = tong * 0.10
phai_tra = tong - giam
print("Phải trả:", phai_tra)
`,
      tests: py`
@ca("tong là tiền 4 vé")
def _():
    v = lay("tong", "biến")
    if isinstance(v, str): hong(f"tong đang là chữ {v[:24]}... Nhân một chuỗi với 4 thì Python lặp chuỗi đó 4 lần. Đổi gia_ve thành số.")
    if not gan(v, 320000): hong(f"tong đang là {v}, phải là 320000.")

@ca("giam là 10%")
def _():
    v = lay("giam", "biến")
    if not gan(v, 32000, 0.01): hong(f"giam đang là {v}, 10% của 320000 là 32000.")

@ca("phai_tra đúng 288000")
def _():
    v = lay("phai_tra", "biến")
    if not gan(v, 288000, 0.01): hong(f"phai_tra đang là {v}.")

@ca("Vẫn tính từ giá và số vé")
def _():
    m = re.sub(r"^so_ve\s*=.*$", "so_ve = 10", nguon, flags=re.M)
    k = {}
    exec(m, k)
    if not gan(k.get("phai_tra"), 720000, 0.01): hong("Đổi thành 10 vé mà số tiền không đổi theo. Hãy sửa công thức, đừng gõ thẳng kết quả.")
`,
      pass: ['Chương trình chạy hết, không báo lỗi.', 'Số tiền phải trả đúng, và vẫn được tính từ biến.'],
      hints: ['Python báo từng lỗi một. Sửa xong lỗi đầu, chạy lại mới thấy lỗi kế tiếp.', 'Lỗi thứ tư không có thông báo: <code>"80000" * 4</code> cho ra <code>"80000800008000080000"</code>. Nháy làm con số thành chữ.'],
      after: '<p>Lỗi có thông báo là lỗi dễ. Lỗi thứ tư mới đáng sợ: không ai báo, chỉ con số vô lý nói cho bạn biết.</p>'
    },
    {
      type: 'python', support: 3, lines: 8,
      title: 'Dọn số tiền viết lộn xộn',
      brief: '<p>Khách nhập giá theo kiểu người Việt hay viết. Biến ba chuỗi thành số nguyên <code>a</code>, <code>b</code>, <code>c</code>, rồi tính <code>tong</code> của cả ba. Máy phải tự dọn: đừng sửa các chuỗi gốc.</p>',
      starter: py`tho_a = " 1.250.000 đ "
tho_b = "350.000VND"
tho_c = "Giá: 90.000"

`,
      solution: py`tho_a = " 1.250.000 đ "
tho_b = "350.000VND"
tho_c = "Giá: 90.000"

a = int(tho_a.replace(".", "").replace("đ", "").strip())
b = int(tho_b.replace(".", "").replace("VND", ""))
c = int(tho_c.replace("Giá:", "").replace(".", ""))
tong = a + b + c
print(tong)
`,
      tests: py`
MONG = {"a": 1250000, "b": 350000, "c": 90000}
def kiem(ten):
    v = lay(ten, "biến")
    if isinstance(v, str): hong(f"{ten} vẫn là chữ {v!r}. Dọn xong thì đổi bằng int(...).")
    if isinstance(v, float) and v < 5000: hong(f"{ten} đang là {v}. Dấu chấm bị hiểu là dấu thập phân. Xóa dấu chấm trước khi đổi.")
    if v != MONG[ten]: hong(f"{ten} đang là {v}, phải là {MONG[ten]}.")

@ca("a = 1250000")
def _(): kiem("a")
@ca("b = 350000")
def _(): kiem("b")
@ca("c = 90000")
def _(): kiem("c")
@ca("tong của cả ba")
def _():
    v = lay("tong", "biến")
    if v != 1690000: hong(f"tong đang là {v!r}, phải là 1690000.")
@ca("Số được dọn ra từ chuỗi gốc")
def _():
    if not all(re.search(rf"{t}\b", nguon.split("tho_c =")[-1].split("\n", 1)[-1]) for t in ("tho_a", "tho_b", "tho_c")): hong("Phần bạn viết chưa dùng đủ ba biến tho_a, tho_b, tho_c. Dọn từ chuỗi gốc, đừng gõ lại con số.")
`,
      pass: ['a, b, c là số nguyên đúng giá trị.', 'tong bằng 1.690.000.', 'Kết quả được dọn từ chuỗi gốc.'],
      hints: ['Với từng chuỗi, liệt kê thứ phải bỏ: dấu chấm, chữ, khoảng trắng.', 'Nối nhiều lệnh dọn liền nhau được: <code>tho_a.replace(".", "").replace("đ", "")</code>. <code>int</code> tự bỏ qua khoảng trắng hai đầu.'],
      after: '<p>Ba chuỗi mà phải viết ba cách dọn khác nhau, khá mệt. Ở [[t6-b4]] bạn sẽ viết một hàm dọn dùng chung cho cả file.</p>'
    }
  ],

  't6-b2': [
    {
      type: 'python', support: 1, lines: 6,
      title: 'Hàm tính phí giao hàng',
      brief: '<p>Viết hàm <code>phi_giao(tien_hang)</code>: đơn <strong>từ</strong> 300.000 đồng thì phí bằng 0, còn lại 25.000.</p>',
      demo: '<p>Mẫu gần giống: vé vào cửa miễn phí cho trẻ <strong>dưới</strong> 6 tuổi, còn lại 50.000.</p><pre>def gia_ve(tuoi):\n    if tuoi &lt; 6:\n        return 0\n    return 50000</pre>',
      starter: py`def phi_giao(tien_hang):
    # Viết quy tắc ở đây
    return 25000

print(phi_giao(300000))
`,
      solution: py`def phi_giao(tien_hang):
    if tien_hang >= 300000:
        return 0
    return 25000

print(phi_giao(300000))
`,
      tests: py`
@ca("Đơn lớn: 500000")
def _(): thu(lay("phi_giao"), (500000,), 0)
@ca("Đơn nhỏ: 120000")
def _(): thu(lay("phi_giao"), (120000,), 25000)
@ca("Đúng mốc 300000")
def _(): thu(lay("phi_giao"), (300000,), 0, "Đề ghi “từ 300.000”, nên đúng 300.000 cũng được miễn. Dùng >= thay cho >.")
@ca("Ngay dưới mốc: 299999")
def _(): thu(lay("phi_giao"), (299999,), 25000)
`,
      pass: ['Đúng ở cả 4 mức tiền, gồm đúng mốc 300.000.'],
      hints: ['Thêm <code>if tien_hang &gt;= 300000:</code> rồi thụt dòng <code>return 0</code> vào 4 dấu cách.', 'Dòng <code>return 25000</code> để ngang với <code>if</code>, không thụt theo.'],
      after: '<p>Không cần viết <code>else</code>: đã <code>return</code> ở trên thì hàm dừng luôn, chạy được tới dòng dưới nghĩa là điều kiện sai.</p>'
    },
    {
      type: 'python', support: 2, lines: 9,
      title: 'Giá sau giảm cho khách',
      brief: '<p>Viết hàm <code>gia_sau_giam(tong, hang)</code> theo quy định của cửa hàng:</p><ul><li>Khách hạng <code>"vang"</code> giảm 10%, hạng <code>"bac"</code> giảm 5%, hạng khác không giảm.</li><li>Đơn <strong>trên</strong> 2.000.000 được giảm <strong>thêm</strong> 100.000, trừ sau khi đã giảm theo hạng. Mốc này xét trên <code>tong</code> ban đầu.</li><li>Trả về số nguyên (dùng <code>round</code>).</li></ul>',
      starter: py`def gia_sau_giam(tong, hang):
    pass

print(gia_sau_giam(1000000, "vang"))   # mong đợi 900000
`,
      solution: py`def gia_sau_giam(tong, hang):
    if hang == "vang":
        tra = tong * 0.90
    elif hang == "bac":
        tra = tong * 0.95
    else:
        tra = tong
    if tong > 2000000:
        tra = tra - 100000
    return round(tra)

print(gia_sau_giam(1000000, "vang"))   # mong đợi 900000
`,
      tests: py`
@ca("Hạng vàng giảm 10%")
def _(): thu(lay("gia_sau_giam"), (1000000, "vang"), 900000)
@ca("Hạng bạc giảm 5%")
def _(): thu(lay("gia_sau_giam"), (1000000, "bac"), 950000)
@ca("Hạng khác không giảm")
def _(): thu(lay("gia_sau_giam"), (1000000, "thuong"), 1000000)
@ca("Đơn lớn được trừ thêm 100000")
def _(): thu(lay("gia_sau_giam"), (3000000, "vang"), 2600000, "Tính 10% trước (2.700.000), rồi mới trừ 100.000.")
@ca("Đúng 2000000 thì chưa được trừ thêm")
def _(): thu(lay("gia_sau_giam"), (2000000, "thuong"), 2000000, "Đề ghi “trên 2.000.000”, nên đúng 2.000.000 chưa được.")
@ca("Mốc xét trên tổng ban đầu")
def _(): thu(lay("gia_sau_giam"), (2100000, "vang"), 1790000, "Tổng ban đầu 2.100.000 đã vượt mốc, dù giảm 10% xong còn 1.890.000.")
@ca("Kết quả là số nguyên")
def _():
    v = lay("gia_sau_giam")(999999, "bac")
    if not isinstance(v, int): hong(f"Kết quả là {v!r}. Dùng round(...) trước khi return.")
`,
      pass: ['Đúng ở 7 ca, gồm mốc 2.000.000 và thứ tự giảm.', 'Trả về số nguyên.'],
      hints: ['Hai quy định độc lập với nhau nên cần hai khối <code>if</code> riêng, không phải một chuỗi <code>elif</code> dài.', 'Cất kết quả tạm vào biến <code>tra</code>. Khối thứ hai so sánh <code>tong</code>, không phải <code>tra</code>.'],
      after: '<p>“Xét trên tổng ban đầu hay tổng sau giảm?” là câu bạn phải hỏi người ra quy định. Code buộc bạn trả lời những câu mà lời nói cho phép bỏ lửng.</p>'
    },
    {
      type: 'python', support: 2, lines: 8,
      title: 'Tiền điện theo bậc',
      brief: '<p>Viết hàm <code>tien_dien(so)</code> với bảng giá giả định:</p><ul><li>50 số đầu: 2.000 đồng mỗi số</li><li>50 số tiếp theo: 2.500 đồng</li><li>Từ số thứ 101: 3.000 đồng</li></ul><p>Tính <strong>lũy tiến</strong>: dùng 60 số thì 50 số tính giá bậc một, 10 số tính giá bậc hai.</p>',
      starter: py`def tien_dien(so):
    pass

print(tien_dien(60))   # mong đợi 125000
`,
      solution: py`def tien_dien(so):
    bac1 = min(so, 50)
    bac2 = min(max(so - 50, 0), 50)
    bac3 = max(so - 100, 0)
    return bac1 * 2000 + bac2 * 2500 + bac3 * 3000

print(tien_dien(60))   # mong đợi 125000
`,
      tests: py`
@ca("30 số, chỉ bậc một")
def _(): thu(lay("tien_dien"), (30,), 60000)
@ca("60 số, hai bậc")
def _():
    f = lay("tien_dien")
    if f(60) == 150000: hong("Bạn tính cả 60 số theo giá bậc hai. Chỉ 10 số vượt mức 50 mới tính 2.500.")
    thu(f, (60,), 125000)
@ca("Đúng 50 số")
def _(): thu(lay("tien_dien"), (50,), 100000)
@ca("Đúng 100 số")
def _(): thu(lay("tien_dien"), (100,), 225000)
@ca("250 số, đủ ba bậc")
def _(): thu(lay("tien_dien"), (250,), 675000, "50 × 2.000 + 50 × 2.500 + 150 × 3.000.")
@ca("Không dùng số nào")
def _(): thu(lay("tien_dien"), (0,), 0)
`,
      pass: ['Đúng ở 6 mức dùng, gồm hai mốc 50, 100 và mức 0.'],
      hints: ['Tính số lượng thuộc từng bậc trước, rồi mới nhân giá.', '<code>bac1 = min(so, 50)</code>. Bậc hai là phần vượt 50 nhưng tối đa 50 số: <code>min(max(so - 50, 0), 50)</code>.'],
      after: '<p>Dùng <code>if/elif</code> cũng đúng. Cách tách bậc dễ sửa hơn khi bảng giá thêm một bậc.</p>'
    },
    {
      type: 'python', support: 3, lines: 9,
      title: 'Kiểm tra số điện thoại',
      brief: '<p>Viết hàm <code>sdt_hop_le(s)</code> nhận một chuỗi, trả về <code>True</code> hoặc <code>False</code>. Bỏ khoảng trắng, dấu chấm và dấu gạch ngang rồi mới xét. Hợp lệ khi còn đúng 10 ký tự, toàn chữ số, và bắt đầu bằng <code>0</code>.</p>',
      starter: py`def sdt_hop_le(s):
    pass
`,
      solution: py`def sdt_hop_le(s):
    s = s.replace(" ", "").replace(".", "").replace("-", "")
    return len(s) == 10 and s.isdigit() and s.startswith("0")
`,
      tests: py`
@ca("Số viết liền")
def _(): thu(lay("sdt_hop_le"), ("0900000112",), True)
@ca("Có khoảng trắng, dấu chấm, gạch ngang")
def _():
    f = lay("sdt_hop_le")
    thu(f, ("0900 000 112",), True); thu(f, (" 0900.000.112 ",), True); thu(f, ("0900-000-112",), True)
@ca("Thiếu hoặc thừa chữ số")
def _():
    f = lay("sdt_hop_le")
    thu(f, ("090000011",), False); thu(f, ("09000001123",), False)
@ca("Không bắt đầu bằng 0")
def _(): thu(lay("sdt_hop_le"), ("8490000011",), False)
@ca("Có lẫn chữ")
def _(): thu(lay("sdt_hop_le"), ("09000O0112",), False, "Ký tự thứ sáu là chữ O, không phải số 0.")
@ca("Chuỗi rỗng")
def _(): thu(lay("sdt_hop_le"), ("",), False)
`,
      pass: ['Đúng ở mọi ca, gồm chuỗi rỗng và chữ O giả số 0.', 'Trả về True hoặc False, không phải chữ.'],
      hints: ['Chuỗi có sẵn <code>.isdigit()</code> và <code>.startswith("0")</code>.', 'Nối ba điều kiện bằng <code>and</code> rồi <code>return</code> thẳng.'],
      after: '<p>Hàm này bắt được số điện thoại <em>sai dạng</em>, không bắt được số <em>bịa đúng dạng</em>. Muốn biết AI có bịa không, phải so với tin nhắn gốc, như bạn đã làm ở [[t2-b2]].</p>'
    }
  ],

  't6-b3': [
    {
      type: 'python', support: 1, lines: 8,
      title: 'Trung bình, kể cả khi không có gì',
      brief: '<p>Viết hàm <code>trung_binh(ds)</code> trả về trung bình cộng của danh sách số. Danh sách rỗng thì trả về <code>0</code>.</p>',
      demo: '<p>Mẫu gần giống: tìm số lớn nhất, danh sách rỗng trả về 0.</p><pre>def lon_nhat(ds):\n    if len(ds) == 0:\n        return 0\n    lon = ds[0]\n    for x in ds:\n        if x &gt; lon:\n            lon = x\n    return lon</pre>',
      starter: py`def trung_binh(ds):
    tong = 0
    for x in ds:
        tong = tong + x
        return tong / len(ds)

print(trung_binh([10, 20, 30]))   # mong đợi 20
`,
      solution: py`def trung_binh(ds):
    if len(ds) == 0:
        return 0
    tong = 0
    for x in ds:
        tong = tong + x
    return tong / len(ds)

print(trung_binh([10, 20, 30]))   # mong đợi 20
`,
      tests: py`
@ca("Ba số")
def _(): thu(lay("trung_binh"), ([10, 20, 30],), 20, "Xem lại return: nó đang nằm trong hay ngoài vòng lặp?", eps=1e-9)
@ca("Một số")
def _(): thu(lay("trung_binh"), ([7],), 7, eps=1e-9)
@ca("Danh sách rỗng")
def _(): thu(lay("trung_binh"), ([],), 0, "Xét trường hợp rỗng trước khi chia.")
@ca("Có số âm")
def _(): thu(lay("trung_binh"), ([-10, 10, 30],), 10, eps=1e-9)
`,
      pass: ['Đúng với danh sách thường, một phần tử, có số âm.', 'Danh sách rỗng trả về 0, không báo lỗi.'],
      hints: ['Code có sẵn dừng ngay ở phần tử đầu, vì <code>return</code> bị thụt vào trong <code>for</code>.', 'Thêm hai dòng ở đầu hàm: <code>if len(ds) == 0:</code> và <code>return 0</code>.'],
      after: '<p>Trả về 0 khi không có dữ liệu là một <em>lựa chọn</em>. Có nơi muốn <code>None</code> để phân biệt “trung bình bằng 0” với “chưa có gì để tính”.</p>'
    },
    {
      type: 'python', support: 2, lines: 7,
      title: 'Lọc đơn lớn và tính tỷ lệ',
      brief: '<p>Viết hàm <code>ty_le_don_lon(ds, nguong)</code> trả về phần trăm số đơn có giá trị <strong>từ</strong> <code>nguong</code> trở lên, làm tròn 1 chữ số thập phân. Danh sách rỗng trả về <code>0</code>.</p>',
      starter: py`def ty_le_don_lon(ds, nguong):
    pass

print(ty_le_don_lon([100, 200, 300], 200))   # mong đợi 66.7
`,
      solution: py`def ty_le_don_lon(ds, nguong):
    if len(ds) == 0:
        return 0
    dem = 0
    for x in ds:
        if x >= nguong:
            dem = dem + 1
    return round(dem / len(ds) * 100, 1)

print(ty_le_don_lon([100, 200, 300], 200))   # mong đợi 66.7
`,
      tests: py`
@ca("Hai trên ba đơn")
def _():
    f = lay("ty_le_don_lon"); v = f([100, 200, 300], 200)
    if gan(v, 0.7) or gan(v, 0.667, 0.001): hong(f"Kết quả {v} là dạng phần, đề cần phần trăm. Nhân 100 trước khi làm tròn.")
    if gan(v, 33.3): hong("Đơn đúng bằng ngưỡng cũng được tính. Dùng >=.")
    thu(f, ([100, 200, 300], 200), 66.7, eps=1e-9)
@ca("Không có đơn nào đạt")
def _(): thu(lay("ty_le_don_lon"), ([1, 2], 10), 0, eps=1e-9)
@ca("Mọi đơn đều đạt")
def _(): thu(lay("ty_le_don_lon"), ([10, 20], 10), 100, eps=1e-9)
@ca("Danh sách rỗng")
def _(): thu(lay("ty_le_don_lon"), ([], 10), 0, eps=1e-9)
`,
      pass: ['Đúng phần trăm, đúng tại ngưỡng.', 'Danh sách rỗng trả về 0.'],
      hints: ['Đây là khuôn cộng dồn: đếm bắt đầu từ 0, gặp đơn đạt thì cộng 1.', 'Kết quả là <code>dem / len(ds) * 100</code>, rồi <code>round(..., 1)</code>.'],
      after: '<p>Tỷ lệ đạt của bộ thử prompt ở [[t2-b8]] chính là phép tính này. Bạn sẽ dùng lại nó để chấm mô hình và chấm ứng dụng AI.</p>'
    },
    {
      type: 'python', support: 2, lines: 8,
      title: 'Danh sách khách không trùng',
      brief: '<p>Viết hàm <code>khach_duy_nhat(ds)</code>: bỏ khoảng trắng hai đầu mỗi tên, bỏ tên rỗng, bỏ tên trùng, <strong>giữ thứ tự xuất hiện lần đầu</strong>. Tên khác nhau ở chữ hoa chữ thường thì coi là trùng, giữ cách viết gặp trước. Không thay đổi danh sách đầu vào.</p>',
      starter: py`def khach_duy_nhat(ds):
    ket_qua = []
    return ket_qua

print(khach_duy_nhat(["Lan ", "dũng", "lan", "", "Dũng", "Hà"]))
# mong đợi ['Lan', 'dũng', 'Hà']
`,
      solution: py`def khach_duy_nhat(ds):
    ket_qua = []
    da_gap = []
    for ten in ds:
        ten = ten.strip()
        khoa = ten.lower()
        if ten != "" and khoa not in da_gap:
            da_gap.append(khoa)
            ket_qua.append(ten)
    return ket_qua

print(khach_duy_nhat(["Lan ", "dũng", "lan", "", "Dũng", "Hà"]))
# mong đợi ['Lan', 'dũng', 'Hà']
`,
      tests: py`
@ca("Ví dụ trong đề")
def _(): thu(lay("khach_duy_nhat"), (["Lan ", "dũng", "lan", "", "Dũng", "Hà"],), ["Lan", "dũng", "Hà"])
@ca("Giữ thứ tự gặp lần đầu")
def _(): thu(lay("khach_duy_nhat"), (["Vy", "An", "Vy", "Bình"],), ["Vy", "An", "Bình"], "set() bỏ trùng được nhưng làm mất thứ tự.")
@ca("Chuỗi chỉ có khoảng trắng cũng là rỗng")
def _(): thu(lay("khach_duy_nhat"), (["  ", "An"],), ["An"], "Bỏ khoảng trắng trước, rồi mới kiểm tra rỗng.")
@ca("Danh sách rỗng")
def _(): thu(lay("khach_duy_nhat"), ([],), [])
@ca("Không sửa danh sách đầu vào")
def _():
    a = ["Lan ", "lan"]
    lay("khach_duy_nhat")(a)
    if a != ["Lan ", "lan"]: hong("Danh sách đầu vào đã bị thay đổi. Chỉ thêm vào ket_qua, đừng xóa hay sửa ds.")
`,
      pass: ['Đúng thứ tự, không trùng, không rỗng.', 'Danh sách đầu vào còn nguyên.'],
      hints: ['Cần nhớ những tên đã gặp. Tạo thêm một danh sách <code>da_gap</code>.', 'Lưu bản chữ thường <code>ten.lower()</code> vào <code>da_gap</code> để so, nhưng thêm bản gốc vào <code>ket_qua</code>.'],
      after: '<p>“So bằng bản chuẩn hóa, lưu bằng bản gốc” là mẹo dùng được ở khắp nơi khi làm sạch dữ liệu.</p>'
    },
    {
      type: 'python', support: 3, lines: 6,
      title: 'Chia danh sách thành từng lô',
      brief: '<p>Bạn có 1.000 tin nhắn cần gửi cho AI, mỗi lần tối đa 20 tin. Viết hàm <code>chia_lo(ds, n)</code> trả về danh sách các lô, mỗi lô nhiều nhất <code>n</code> phần tử, lô cuối có thể thiếu.</p>',
      starter: py`def chia_lo(ds, n):
    pass

print(chia_lo([1, 2, 3, 4, 5], 2))   # mong đợi [[1, 2], [3, 4], [5]]
`,
      solution: py`def chia_lo(ds, n):
    cac_lo = []
    for i in range(0, len(ds), n):
        cac_lo.append(ds[i:i + n])
    return cac_lo

print(chia_lo([1, 2, 3, 4, 5], 2))   # mong đợi [[1, 2], [3, 4], [5]]
`,
      tests: py`
@ca("Lô cuối bị thiếu")
def _(): thu(lay("chia_lo"), ([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]], "Lô cuối chỉ có một phần tử, đừng làm rơi nó.")
@ca("Chia vừa khít")
def _(): thu(lay("chia_lo"), ([1, 2, 3, 4], 2), [[1, 2], [3, 4]], "Không được có lô rỗng ở cuối.")
@ca("Lô lớn hơn danh sách")
def _(): thu(lay("chia_lo"), ([1, 2], 20), [[1, 2]])
@ca("Danh sách rỗng")
def _(): thu(lay("chia_lo"), ([], 5), [])
@ca("1000 phần tử, lô 20")
def _():
    k = lay("chia_lo")(list(range(1000)), 20)
    if len(k) != 50: hong(f"Phải có 50 lô, bài của bạn có {len(k)}.")
    if [x for lo in k for x in lo] != list(range(1000)): hong("Ghép các lô lại không ra danh sách ban đầu. Có phần tử bị mất, lặp hoặc sai thứ tự.")
`,
      pass: ['Không mất, không lặp, đúng thứ tự.', 'Không có lô rỗng.'],
      hints: ['<code>range(0, len(ds), n)</code> cho vị trí bắt đầu của từng lô.', 'Cắt khúc <code>ds[i:i + n]</code> không báo lỗi khi vượt quá cuối danh sách, nó chỉ lấy phần còn lại.'],
      after: '<p>Hàm sáu dòng này nằm trong hầu hết hệ thống xử lý dữ liệu bằng AI. Bạn sẽ gặp lại nó khi huấn luyện mô hình theo lô và khi gửi yêu cầu theo lô.</p>'
    }
  ],

  't6-b4': [
    {
      type: 'python', support: 1, lines: 7,
      title: 'Đếm số lần xuất hiện',
      brief: '<p>AI đã gắn nhãn cho một loạt phản hồi. Viết hàm <code>dem_nhan(ds)</code> trả về từ điển: nhãn nào xuất hiện mấy lần.</p>',
      demo: '<p>Mẫu gần giống: cộng tiền theo tên khách.</p><pre>tong = {}\nfor ten, tien in [("Lan", 5), ("Hà", 2), ("Lan", 1)]:\n    tong[ten] = tong.get(ten, 0) + tien\n# {"Lan": 6, "Hà": 2}</pre>',
      starter: py`def dem_nhan(ds):
    dem = {}
    for nhan in ds:
        dem[nhan] = 1
    return dem

print(dem_nhan(["Giao hàng", "Khác", "Giao hàng"]))
`,
      solution: py`def dem_nhan(ds):
    dem = {}
    for nhan in ds:
        dem[nhan] = dem.get(nhan, 0) + 1
    return dem

print(dem_nhan(["Giao hàng", "Khác", "Giao hàng"]))
`,
      tests: py`
@ca("Có nhãn lặp lại")
def _(): thu(lay("dem_nhan"), (["Giao hàng", "Khác", "Giao hàng"],), {"Giao hàng": 2, "Khác": 1}, "Mỗi lần gặp lại phải cộng thêm 1 vào số đang có, không gán lại bằng 1.")
@ca("Mọi nhãn giống nhau")
def _(): thu(lay("dem_nhan"), (["Khác"] * 5,), {"Khác": 5})
@ca("Danh sách rỗng")
def _(): thu(lay("dem_nhan"), ([],), {})
`,
      pass: ['Đếm đúng khi nhãn lặp lại.', 'Danh sách rỗng trả về từ điển rỗng.'],
      hints: ['Dùng <code>dem.get(nhan, 0)</code> để lấy số đang có, chưa có thì là 0.', '<code>dem[nhan] = dem.get(nhan, 0) + 1</code>'],
      after: '<p>Đếm nhãn là việc đầu tiên nên làm với mọi bộ dữ liệu. Ở [[t3-b1]] nó cho bạn biết dữ liệu có bị lệch hay không.</p>'
    },
    {
      type: 'python', support: 2, lines: 8,
      title: 'Doanh thu theo chi nhánh',
      brief: '<p>Viết hàm <code>doanh_thu(cac_don)</code>. Mỗi đơn là một từ điển có <code>"cn"</code>, <code>"tien"</code> (số nguyên) và <code>"tt"</code>. Chỉ cộng đơn có <code>"tt"</code> là <code>"Xong"</code>. Đơn thiếu khóa <code>"cn"</code> hoặc có <code>"cn"</code> rỗng thì xếp vào <code>"Chưa rõ"</code>. Trả về từ điển.</p>',
      starter: py`def doanh_thu(cac_don):
    tong = {}
    return tong

print(doanh_thu([
    {"cn": "Quận 1", "tien": 100, "tt": "Xong"},
    {"cn": "Quận 1", "tien": 50, "tt": "Xong"},
    {"cn": "Thủ Đức", "tien": 999, "tt": "Đã hủy"},
]))   # mong đợi {'Quận 1': 150}
`,
      solution: py`def doanh_thu(cac_don):
    tong = {}
    for d in cac_don:
        if d["tt"] != "Xong":
            continue
        cn = d.get("cn", "") or "Chưa rõ"
        tong[cn] = tong.get(cn, 0) + d["tien"]
    return tong

print(doanh_thu([
    {"cn": "Quận 1", "tien": 100, "tt": "Xong"},
    {"cn": "Quận 1", "tien": 50, "tt": "Xong"},
    {"cn": "Thủ Đức", "tien": 999, "tt": "Đã hủy"},
]))   # mong đợi {'Quận 1': 150}
`,
      tests: py`
def don(cn, tien, tt="Xong"): return {"cn": cn, "tien": tien, "tt": tt}
@ca("Cộng theo chi nhánh")
def _(): thu(lay("doanh_thu"), ([don("A", 100), don("B", 70), don("A", 50)],), {"A": 150, "B": 70})
@ca("Bỏ đơn hủy")
def _(): thu(lay("doanh_thu"), ([don("A", 100), don("B", 999, "Đã hủy")],), {"A": 100}, "Chi nhánh chỉ có đơn hủy thì không xuất hiện trong kết quả.")
@ca("Chi nhánh rỗng")
def _(): thu(lay("doanh_thu"), ([don("", 30), don("A", 10)],), {"Chưa rõ": 30, "A": 10})
@ca("Thiếu hẳn khóa cn")
def _(): thu(lay("doanh_thu"), ([{"tien": 20, "tt": "Xong"}, don("", 5)],), {"Chưa rõ": 25}, "Dùng .get(\"cn\") thay vì [\"cn\"] để không bị KeyError.")
@ca("Không có đơn nào")
def _(): thu(lay("doanh_thu"), ([],), {})
`,
      pass: ['Cộng đúng, bỏ đơn không phải “Xong”.', 'Đơn thiếu chi nhánh vào nhóm “Chưa rõ”, không làm chương trình dừng.'],
      hints: ['Hai khuôn lồng nhau: lọc (chỉ đơn “Xong”) rồi gom nhóm.', '<code>d.get("cn", "")</code> cho chuỗi rỗng khi thiếu khóa. Sau đó chỉ cần xét một trường hợp: rỗng.'],
      after: '<p><code>x or "Chưa rõ"</code> nghĩa là: nếu <code>x</code> rỗng thì lấy vế sau. Gọn, nhưng cẩn thận: số 0 cũng bị coi là rỗng.</p>'
    },
    {
      type: 'python', support: 2, lines: 12,
      title: 'Đọc file đơn hàng bẩn',
      files: { 'don_hang.csv': 'ma,chi_nhanh,so_tien\nM001,Quận 1,450000\nM002, Thủ Đức ,"1.250.000"\nM003,Quận 1,"1,2tr"\nM004,Gò Vấp, 380.000 đ \n' },
      brief: '<p>File <code>don_hang.csv</code> có sẵn. Viết hai hàm:</p><ul><li><code>doc_tien(s)</code>: đổi <code>"450000"</code>, <code>"1.250.000"</code>, <code>" 380.000 đ "</code>, <code>"1,2tr"</code> thành số nguyên.</li><li><code>doc_don(ten_file)</code>: trả về danh sách từ điển có <code>"ma"</code>, <code>"cn"</code> (đã bỏ khoảng trắng thừa) và <code>"tien"</code> (số nguyên).</li></ul>',
      starter: py`import csv

def doc_tien(s):
    pass

def doc_don(ten_file):
    pass

print(doc_don("don_hang.csv"))
`,
      solution: py`import csv

def doc_tien(s):
    s = s.replace("đ", "").strip()
    if s.endswith("tr"):
        so = float(s[:-2].replace(",", "."))
        return round(so * 1_000_000)
    return int(s.replace(".", ""))

def doc_don(ten_file):
    ket_qua = []
    with open(ten_file, encoding="utf-8") as f:
        for d in csv.DictReader(f):
            ket_qua.append({
                "ma": d["ma"].strip(),
                "cn": d["chi_nhanh"].strip(),
                "tien": doc_tien(d["so_tien"]),
            })
    return ket_qua

print(doc_don("don_hang.csv"))
`,
      tests: py`
@ca("doc_tien: số viết liền và có dấu chấm")
def _():
    f = lay("doc_tien")
    thu(f, ("450000",), 450000); thu(f, ("1.250.000",), 1250000); thu(f, ("380.000",), 380000)
@ca("doc_tien: có chữ đ và khoảng trắng")
def _(): thu(lay("doc_tien"), (" 380.000 đ ",), 380000)
@ca("doc_tien: viết theo triệu")
def _():
    f = lay("doc_tien")
    thu(f, ("1,2tr",), 1200000, "“1,2tr” dùng dấu phẩy thập phân kiểu Việt Nam. Đổi dấu phẩy thành dấu chấm, float(...), rồi nhân 1.000.000."); thu(f, ("3tr",), 3000000)
    thu(f, ("2,3tr",), 2300000, "2.3 * 1000000 có thể ra 2299999.99. Dùng round(...) thay vì int(...).")
@ca("doc_don đọc đủ 4 đơn")
def _():
    k = lay("doc_don")("don_hang.csv")
    if not isinstance(k, list) or len(k) != 4: hong(f"Phải trả về danh sách 4 đơn, bài của bạn trả về {str(k)[:80]}.")
    if set(k[0]) != {"ma", "cn", "tien"}: hong(f"Mỗi đơn cần đúng 3 khóa ma, cn, tien. Đang có: {sorted(k[0])}.")
    if k[1]["cn"] != "Thủ Đức": hong(f"Chi nhánh thứ hai là {k[1]['cn']!r}, còn khoảng trắng thừa. Dùng .strip().")
    if [d["tien"] for d in k] != [450000, 1250000, 1200000, 380000]: hong(f"Cột tien đang là {[d['tien'] for d in k]}.")
@ca("Chạy đúng với một file khác")
def _():
    with open("khac.csv", "w", encoding="utf-8") as f: f.write("ma,chi_nhanh,so_tien\nX1,Huế,90.000\n")
    thu(lay("doc_don"), ("khac.csv",), [{"ma": "X1", "cn": "Huế", "tien": 90000}], "Mở file theo tham số ten_file, đừng ghi cứng don_hang.csv.")
`,
      pass: ['doc_tien đúng với cả bốn kiểu viết.', 'doc_don đúng với file có sẵn và với một file khác.'],
      hints: ['Làm <code>doc_tien</code> trước, thử riêng nó bằng vài lệnh <code>print</code>.', 'Kiểm tra <code>s.endswith("tr")</code> trước, vì dấu phẩy và dấu chấm mang nghĩa khác nhau trong hai trường hợp.', '<code>s[:-2]</code> là chuỗi bỏ hai ký tự cuối.'],
      after: '<p>Tách “dọn một ô” khỏi “đọc cả file” giúp bạn thử từng phần. Khi gặp kiểu viết mới, chỉ phải sửa một chỗ.</p>'
    },
    {
      type: 'python', support: 3, lines: 9,
      title: 'Lấy câu trả lời ra khỏi JSON',
      brief: '<p>API của mô hình AI trả về một chuỗi JSON lồng nhiều lớp, dạng như trong code. Viết hàm <code>tach(chuoi)</code> trả về từ điển:</p><ul><li><code>"chu"</code>: ghép nội dung của mọi khối có <code>type</code> là <code>"text"</code>, theo thứ tự, không thêm gì ở giữa. Bỏ qua các loại khối khác.</li><li><code>"token"</code>: tổng <code>input_tokens</code> và <code>output_tokens</code>.</li></ul>',
      starter: py`import json

mau = '''{"model": "mo-hinh-a",
 "content": [
   {"type": "thinking", "thinking": "..."},
   {"type": "text", "text": "Xin "},
   {"type": "text", "text": "chào"}],
 "usage": {"input_tokens": 12, "output_tokens": 5}}'''

def tach(chuoi):
    pass

print(tach(mau))   # mong đợi {'chu': 'Xin chào', 'token': 17}
`,
      solution: py`import json

mau = '''{"model": "mo-hinh-a",
 "content": [
   {"type": "thinking", "thinking": "..."},
   {"type": "text", "text": "Xin "},
   {"type": "text", "text": "chào"}],
 "usage": {"input_tokens": 12, "output_tokens": 5}}'''

def tach(chuoi):
    d = json.loads(chuoi)
    chu = ""
    for khoi in d["content"]:
        if khoi["type"] == "text":
            chu = chu + khoi["text"]
    dung = d["usage"]
    return {"chu": chu, "token": dung["input_tokens"] + dung["output_tokens"]}

print(tach(mau))   # mong đợi {'chu': 'Xin chào', 'token': 17}
`,
      tests: py`
def tao(khoi, a=1, b=2): return json.dumps({"content": khoi, "usage": {"input_tokens": a, "output_tokens": b}}, ensure_ascii=False)
@ca("Ví dụ trong đề")
def _(): thu(lay("tach"), (tao([{"type": "thinking", "thinking": "x"}, {"type": "text", "text": "Xin "}, {"type": "text", "text": "chào"}], 12, 5),), {"chu": "Xin chào", "token": 17})
@ca("Khối chữ nằm ở đầu")
def _(): thu(lay("tach"), (tao([{"type": "text", "text": "A"}, {"type": "tool_use", "name": "tim"}]),), {"chu": "A", "token": 3}, "Đừng giả định vị trí. Hãy xét type của từng khối.")
@ca("Không có khối chữ nào")
def _(): thu(lay("tach"), (tao([{"type": "tool_use", "name": "tim"}]),), {"chu": "", "token": 3})
@ca("Danh sách khối rỗng")
def _(): thu(lay("tach"), (tao([], 7, 0),), {"chu": "", "token": 7})
`,
      pass: ['Lấy đúng chữ dù khối nằm ở đâu.', 'Không hỏng khi không có khối chữ nào.', 'Tổng token đúng.'],
      hints: ['Đi từng lớp: <code>d = json.loads(chuoi)</code>, rồi <code>d["content"]</code> là một danh sách.', 'Khối không phải <code>"text"</code> thì không có khóa <code>"text"</code>, nên phải xét <code>type</code> trước.'],
      after: '<p>Đây gần như đúng dạng câu trả lời của API Claude mà bạn sẽ gặp ở [[t5-b2]]. Lấy cứng <code>content[0]["text"]</code> là lỗi rất nhiều người mắc.</p>'
    }
  ],

  't6-b5': [
    {
      type: 'python', support: 2, lines: 12,
      title: 'Ba lỗi trong code AI viết',
      brief: '<p>Bạn nhờ AI viết hàm <code>trung_vi(ds)</code>: sắp xếp rồi lấy số đứng giữa; có số chẵn phần tử thì lấy trung bình của hai số giữa; danh sách rỗng trả về <code>None</code>. Code trông ổn và đúng với <code>[1, 2, 3]</code>. Nhưng nó có <strong>3 lỗi</strong>. Tìm và sửa.</p>',
      starter: py`def trung_vi(ds):
    ds.sort()
    n = len(ds)
    giua = n // 2
    if n % 2 == 1:
        return ds[giua]
    return (ds[giua] + ds[giua + 1]) / 2

print(trung_vi([1, 2, 3]))      # 2
`,
      solution: py`def trung_vi(ds):
    if len(ds) == 0:
        return None
    ds = sorted(ds)
    n = len(ds)
    giua = n // 2
    if n % 2 == 1:
        return ds[giua]
    return (ds[giua - 1] + ds[giua]) / 2

print(trung_vi([1, 2, 3]))      # 2
print(trung_vi([4, 1, 3, 2]))   # 2.5
`,
      tests: py`
@ca("Số lẻ phần tử, chưa sắp xếp")
def _(): thu(lay("trung_vi"), ([9, 1, 5],), 5)
@ca("Số chẵn phần tử")
def _(): thu(lay("trung_vi"), ([4, 1, 3, 2],), 2.5, "Với 4 phần tử, hai số giữa nằm ở vị trí 1 và 2.", eps=1e-9)
@ca("Hai phần tử")
def _(): thu(lay("trung_vi"), ([10, 20],), 15, eps=1e-9)
@ca("Danh sách rỗng")
def _(): thu(lay("trung_vi"), ([],), None)
@ca("Không đảo lộn danh sách của người gọi")
def _():
    a = [3, 1, 2]
    lay("trung_vi")(a)
    if a != [3, 1, 2]: hong(f"Sau khi gọi hàm, danh sách [3, 1, 2] của người gọi biến thành {a}. ds.sort() sửa thẳng lên bản gốc, còn sorted(ds) tạo bản mới.")
`,
      pass: ['Đúng với số lẻ, số chẵn, hai phần tử và rỗng.', 'Không làm thay đổi danh sách đầu vào.'],
      hints: ['Thử <code>[10, 20]</code> và <code>[]</code>. Thông báo lỗi chỉ thẳng vào dòng có vấn đề.', 'Lỗi thứ ba không ảnh hưởng tới kết quả trả về. Gọi hàm xong, in lại danh sách ban đầu xem.'],
      after: '<p>AI thử với <code>[1, 2, 3]</code>: lẻ, đã sắp xếp sẵn, không rỗng. Cả ba lỗi trốn đúng vào những chỗ ví dụ đó không chạm tới.</p>'
    },
    {
      type: 'python', support: 3, lines: 14,
      title: 'Viết bộ thử bắt được code sai',
      brief: '<p>Lần này đổi vai: bạn viết <strong>phép thử</strong>. Hàm cần thử là <code>xep_loai(diem)</code>: từ 8 trở lên là <code>"Giỏi"</code>, từ 5 đến dưới 8 là <code>"Đạt"</code>, dưới 5 là <code>"Chưa đạt"</code>, ngoài khoảng 0 đến 10 trả về <code>None</code>.</p><p>Viết hàm <code>kiem_tra(xep_loai)</code> gồm các <code>assert</code>. Trang này sẽ đưa vào một bản đúng và <strong>sáu bản sai</strong>. Bộ thử của bạn phải cho qua bản đúng và bắt được cả sáu bản sai.</p>',
      starter: py`def kiem_tra(xep_loai):
    assert xep_loai(9) == "Giỏi"
    assert xep_loai(6) == "Đạt"
    assert xep_loai(3) == "Chưa đạt"
`,
      solution: py`def kiem_tra(xep_loai):
    assert xep_loai(9) == "Giỏi"
    assert xep_loai(6) == "Đạt"
    assert xep_loai(3) == "Chưa đạt"
    assert xep_loai(8) == "Giỏi", "đúng mốc 8"
    assert xep_loai(7.9) == "Đạt", "ngay dưới 8"
    assert xep_loai(5) == "Đạt", "đúng mốc 5"
    assert xep_loai(4.9) == "Chưa đạt", "ngay dưới 5"
    assert xep_loai(0) == "Chưa đạt", "điểm 0 vẫn hợp lệ"
    assert xep_loai(10) == "Giỏi", "điểm 10 vẫn hợp lệ"
    assert xep_loai(-1) is None, "điểm âm"
    assert xep_loai(11) is None, "quá 10"
`,
      tests: py`
def dung(d):
    if d < 0 or d > 10: return None
    return "Giỏi" if d >= 8 else "Đạt" if d >= 5 else "Chưa đạt"
SAI = [
    ("bản dùng > 8 thay vì >= 8", lambda d: None if d < 0 or d > 10 else "Giỏi" if d > 8 else "Đạt" if d >= 5 else "Chưa đạt"),
    ("bản dùng > 5 thay vì >= 5", lambda d: None if d < 0 or d > 10 else "Giỏi" if d >= 8 else "Đạt" if d > 5 else "Chưa đạt"),
    ("bản quên kiểm tra điểm âm", lambda d: None if d > 10 else dung(max(d, 0))),
    ("bản quên kiểm tra điểm quá 10", lambda d: None if d < 0 else dung(min(d, 10))),
    ("bản coi điểm 0 là không hợp lệ", lambda d: None if not d else dung(d)),
    ("bản làm tròn điểm trước khi xếp loại", lambda d: None if d < 0 or d > 10 else dung(int(d + 0.5))),
]
GOI_Y = ["Thử đúng mốc 8.", "Thử đúng mốc 5.", "Thử một điểm âm.", "Thử một điểm lớn hơn 10.", "Thử điểm 0.", "Thử một điểm lẻ ngay dưới mốc, ví dụ 7.9."]
def qua(f):
    try: lay("kiem_tra")(f)
    except AssertionError: return False
    return True

@ca("Cho qua bản đúng")
def _():
    try: lay("kiem_tra")(dung)
    except AssertionError as e: hong(f"Bộ thử của bạn đánh trượt cả bản đúng{': ' + str(e) if str(e) else ''}. Đọc lại đề xem đáp án mong đợi đã đúng chưa.")

def tao(i):
    @ca(f"Bắt được bản sai số {i + 1}")
    def _():
        if qua(SAI[i][1]): hong(f"Lọt lưới: {SAI[i][0]}. {GOI_Y[i]}")
for i in range(6): tao(i)
`,
      pass: ['Bản đúng được cho qua.', 'Cả sáu bản sai đều bị bắt.'],
      hints: ['Với mỗi mốc, thử đúng mốc và ngay dưới mốc.', 'Khoảng 0 đến 10 có hai đầu. Thử cả hai đầu và ngay ngoài hai đầu.'],
      after: '<p>Ba phép thử ban đầu nhìn đầy đủ mà để lọt cả sáu bản sai. Từ nay, khi AI đưa code kèm phép thử “đã qua hết”, bạn biết phải hỏi: phép thử đó bắt được gì?</p>'
    },
    {
      type: 'python', support: 3, lines: 12,
      title: 'Dữ liệu hỏng thì báo, đừng giấu',
      brief: '<p>Viết hàm <code>cong_tien(ds)</code> nhận danh sách chuỗi như <code>["100", "abc", "250"]</code>. Trả về từ điển: <code>"tong"</code> là tổng các ô đọc được thành số nguyên, <code>"loi"</code> là danh sách <strong>vị trí</strong> các ô không đọc được (đếm từ 0). Chỉ bắt đúng loại lỗi đổi số. Nếu một ô là <code>None</code> thì để chương trình báo lỗi <code>TypeError</code> như bình thường, vì đó là lỗi của người gọi.</p>',
      starter: py`def cong_tien(ds):
    pass

print(cong_tien(["100", "abc", "250"]))   # mong đợi {'tong': 350, 'loi': [1]}
`,
      solution: py`def cong_tien(ds):
    tong = 0
    loi = []
    for i, s in enumerate(ds):
        try:
            tong = tong + int(s)
        except ValueError:
            loi.append(i)
    return {"tong": tong, "loi": loi}

print(cong_tien(["100", "abc", "250"]))   # mong đợi {'tong': 350, 'loi': [1]}
`,
      tests: py`
@ca("Một ô hỏng ở giữa")
def _(): thu(lay("cong_tien"), (["100", "abc", "250"],), {"tong": 350, "loi": [1]}, "Gặp ô hỏng thì ghi lại vị trí rồi đi tiếp, đừng dừng cả vòng lặp.")
@ca("Nhiều ô hỏng, có ô rỗng")
def _(): thu(lay("cong_tien"), (["", "5", "x", "7"],), {"tong": 12, "loi": [0, 2]})
@ca("Không có ô nào hỏng")
def _(): thu(lay("cong_tien"), (["1", " 2 "],), {"tong": 3, "loi": []})
@ca("Hai ô hỏng giống hệt nhau")
def _(): thu(lay("cong_tien"), (["x", "1", "x"],), {"tong": 1, "loi": [0, 2]}, "ds.index(s) luôn trả về vị trí đầu tiên. Dùng enumerate(ds).")
@ca("Không nuốt lỗi loại khác")
def _():
    try: lay("cong_tien")(["1", None])
    except TypeError: return
    hong("Ô None bị nuốt mất. Bắt đúng ValueError, đừng viết except trống hoặc except Exception.")
`,
      pass: ['Cộng đúng và chỉ ra đúng vị trí ô hỏng.', 'Lỗi TypeError không bị giấu.'],
      hints: ['Đặt <code>try/except</code> <em>bên trong</em> vòng lặp, để một ô hỏng không làm dừng những ô sau.', '<code>int("abc")</code> gây ra <code>ValueError</code>. Bắt đúng loại đó.'],
      after: '<p>Kết quả “350, có 1 ô không đọc được” đáng tin hơn nhiều so với “350”. Báo cáo tốt luôn nói mình đã bỏ qua cái gì.</p>'
    },
    {
      type: 'python', support: 3, lines: 18,
      title: 'Nghiệm thu code AI trước khi dùng',
      brief: '<p>AI viết hàm <code>khach_mua_nhieu(cac_don, n)</code> theo yêu cầu: trả về tên <code>n</code> khách có <strong>tổng tiền</strong> cao nhất, xếp từ cao xuống thấp. Tổng bằng nhau thì xếp theo tên từ A đến Z. Bỏ đơn có <code>"tien"</code> âm hoặc bằng 0. Tên khác nhau ở khoảng trắng thừa hai đầu là cùng một khách.</p><p>Code chạy đúng ví dụ của AI nhưng <strong>làm sai yêu cầu ở nhiều chỗ</strong>. Lần này không ai nói có mấy lỗi. Tự nghĩ ca thử, tìm và sửa.</p>',
      starter: py`def khach_mua_nhieu(cac_don, n):
    tong = {}
    for don in cac_don:
        if don["tien"] < 0:
            continue
        tong[don["ten"]] = don["tien"]
    xep = sorted(tong, key=lambda ten: tong[ten])
    return xep[:n]

# Ví dụ của AI, kết quả đúng
print(khach_mua_nhieu([{"ten": "Lan", "tien": 100}], 1))
`,
      solution: py`def khach_mua_nhieu(cac_don, n):
    tong = {}
    for don in cac_don:
        if don["tien"] <= 0:
            continue
        ten = don["ten"].strip()
        tong[ten] = tong.get(ten, 0) + don["tien"]
    xep = sorted(tong, key=lambda ten: (-tong[ten], ten))
    return xep[:n]

print(khach_mua_nhieu([{"ten": "Lan", "tien": 100}], 1))
`,
      tests: py`
def D(*c): return [{"ten": t, "tien": x} for t, x in c]
@ca("Cộng nhiều đơn của cùng một khách")
def _(): thu(lay("khach_mua_nhieu"), (D(("An", 100), ("Bình", 150), ("An", 100)), 1), ["An"], "An có hai đơn, tổng 200. Code đang ghi đè thay vì cộng dồn.")
@ca("Xếp từ cao xuống thấp")
def _(): thu(lay("khach_mua_nhieu"), (D(("An", 10), ("Bình", 30), ("Chi", 20)), 3), ["Bình", "Chi", "An"])
@ca("Tổng bằng nhau thì theo tên")
def _(): thu(lay("khach_mua_nhieu"), (D(("Chi", 50), ("An", 50), ("Bình", 90)), 3), ["Bình", "An", "Chi"], "Khóa sắp xếp có thể là một cặp: (-tong[ten], ten).")
@ca("Khoảng trắng thừa")
def _(): thu(lay("khach_mua_nhieu"), (D(("An ", 60), (" An", 60), ("Bình", 100)), 2), ["An", "Bình"])
@ca("Bỏ đơn 0 đồng")
def _(): thu(lay("khach_mua_nhieu"), (D(("An", 0), ("Bình", 10)), 5), ["Bình"], "Yêu cầu bỏ cả đơn âm lẫn đơn bằng 0.")
@ca("Hỏi nhiều hơn số khách, hoặc không có đơn")
def _():
    f = lay("khach_mua_nhieu")
    thu(f, (D(("An", 5)), 10), ["An"]); thu(f, ([], 3), [])
`,
      pass: ['Đúng ở 6 nhóm ca, mỗi nhóm ứng với một câu trong yêu cầu.'],
      hints: ['Đọc lại yêu cầu, mỗi câu viết một ca thử nhỏ. Câu nào code làm sai thì sửa câu đó.', 'Có năm chỗ sai: cộng dồn, chiều sắp xếp, tổng bằng nhau, khoảng trắng, đơn 0 đồng.', 'Xếp giảm dần theo tổng rồi tăng dần theo tên: <code>key=lambda ten: (-tong[ten], ten)</code>.'],
      after: '<p>Bạn vừa làm đúng quy trình nghiệm thu: <strong>mỗi câu trong yêu cầu là một phép thử</strong>. Đây là kỹ năng giữ cho bạn làm chủ, dù AI viết code giỏi tới đâu.</p>'
    }
  ]
};
