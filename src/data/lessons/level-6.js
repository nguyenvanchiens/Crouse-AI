// Chương 3: Python đủ dùng. Đoạn code nào có `out` đều được scripts/test-python.mjs chạy thật để đối chiếu.
const lessons = {
  't6-b1': {
    duration: 12,
    summary: 'Viết những dòng Python đầu tiên ngay trong trình duyệt: biến, số, chữ, in kết quả và đọc thông báo lỗi mà không hoảng.',
    goals: [
      'Tạo biến, tính toán và in ra kết quả có câu chữ',
      'Đổi qua lại giữa chữ và số, dọn được số tiền viết kiểu “1.250.000 đ”',
      'Đọc thông báo lỗi để tìm đúng dòng cần sửa'
    ],
    blocks: [
      { type: 'p', text: 'Ở [[t2]], bạn giao việc cho AI bằng câu chữ. Từ đây bạn ra lệnh cho máy bằng code. Máy làm đúng từng chữ bạn viết, nhanh, không mệt và không bao giờ đoán hộ. Đó vừa là điểm mạnh vừa là chỗ người mới hay bực mình.' },
      { type: 'p', text: 'Bạn không cần cài gì. Phần bài tập có ô viết code, bấm chạy là Python chạy ngay trong trình duyệt. Chương này chỉ dạy đúng những phần ba chương sau cần tới.' },

      { type: 'h', text: 'Biến: cái hộp có dán nhãn' },
      { type: 'p', text: 'Chương trình là danh sách lệnh chạy từ trên xuống. <strong>Biến</strong> là một cái tên bạn đặt cho một giá trị, để lát nữa gọi lại:' },
      { type: 'code', lang: 'python', code: `gia = 45000
so_luong = 3
tong = gia * so_luong
print(tong)`, out: '135000' },
      { type: 'p', text: 'Dấu <code>=</code> nghĩa là “cất vào”, không phải “bằng nhau”. Dòng thứ ba đọc là: lấy <code>gia</code> nhân <code>so_luong</code>, cất kết quả vào <code>tong</code>. Lệnh <code>print(...)</code> in giá trị ra màn hình, và là người bạn thân nhất của bạn khi tìm lỗi.' },
      { type: 'list', items: [
        'Tên biến viết liền, không dấu, nối bằng gạch dưới: <code>so_luong</code>. Python cho phép tên có dấu, nhưng gõ nhầm rất khó thấy.',
        'Chữ hoa và chữ thường khác nhau: <code>Gia</code> và <code>gia</code> là hai cái hộp.',
        'Dòng bắt đầu bằng <code>#</code> là ghi chú cho người đọc, máy bỏ qua.'
      ] },
      { type: 'analogy', text: 'Biến giống nhãn dán trên hộp đựng đồ trong bếp. Bạn đọc nhãn “đường” rồi lấy, không cần nhớ trong hộp có bao nhiêu gam. Thay đường mới vào thì nhãn vẫn vậy, chỉ thứ bên trong đổi.' },

      { type: 'h', text: 'Số và phép tính' },
      { type: 'table', head: ['Viết', 'Nghĩa', 'Kết quả'], rows: [
        ['<code>7 / 2</code>', 'Chia thường', '3.5'],
        ['<code>7 // 2</code>', 'Chia lấy phần nguyên', '3'],
        ['<code>7 % 2</code>', 'Phần dư', '1'],
        ['<code>2 ** 3</code>', 'Lũy thừa', '8'],
        ['<code>round(3.14159, 2)</code>', 'Làm tròn 2 chữ số', '3.14']
      ] },
      { type: 'p', text: 'Python viết số thập phân bằng dấu chấm: <code>0.08</code>, không phải <code>0,08</code>. Số lớn không có dấu ngăn nghìn: <code>1250000</code>. Muốn dễ đọc thì dùng gạch dưới: <code>1_250_000</code>.' },

      { type: 'h', text: 'Chữ và cách ghép chữ với số' },
      { type: 'p', text: 'Chữ (lập trình viên gọi là <strong>chuỗi</strong>) nằm trong dấu nháy. Muốn chèn giá trị vào giữa câu, đặt chữ <code>f</code> trước dấu nháy và viết tên biến trong ngoặc nhọn:' },
      { type: 'code', lang: 'python', code: `ten = "Lan"
tong = 1250000
print(f"Khách {ten} trả {tong} đồng")
print(f"Khách {ten} trả {tong:,} đồng")
print(f"Khách {ten} trả {tong:,} đồng".replace(",", "."))`, out: `Khách Lan trả 1250000 đồng
Khách Lan trả 1,250,000 đồng
Khách Lan trả 1.250.000 đồng`, caption: 'Phần “:,” thêm dấu ngăn nghìn kiểu Mỹ. Đổi dấu phẩy thành dấu chấm để có kiểu Việt Nam.' },
      { type: 'p', text: 'Chuỗi có sẵn nhiều công cụ để dọn dẹp. Ba cái bạn sẽ dùng mỗi ngày:' },
      { type: 'code', lang: 'python', code: `tho = "  1.250.000 đ "
sach = tho.strip()            # bỏ khoảng trắng hai đầu
sach = sach.replace("đ", "")  # bỏ chữ đ
sach = sach.replace(".", "")  # bỏ dấu chấm
so = int(sach)                # đổi chữ thành số nguyên
print(so + 1)`, out: '1250001' },
      { type: 'p', text: '<code>"1250000"</code> trong nháy là chữ, không cộng trừ được. <code>int(...)</code> đổi thành số nguyên, <code>float(...)</code> đổi thành số thập phân, <code>str(...)</code> đổi ngược lại thành chữ. Dữ liệu đọc từ file hay từ AI hầu như luôn đến dưới dạng chữ.' },

      { type: 'h', text: 'Đọc thông báo lỗi' },
      { type: 'p', text: 'Lỗi là chuyện bình thường, người viết code mười năm vẫn gặp mỗi ngày. Đọc theo thứ tự: <strong>loại lỗi</strong>, <strong>số dòng</strong>, rồi nhìn đúng dòng đó và <strong>dòng ngay phía trên</strong>.' },
      { type: 'code', lang: 'python', fails: true, code: `gia = "45000"
print(gia + 5000)`, out: 'TypeError: can only concatenate str (not "int") to str', caption: 'TypeError: bạn đang cộng chữ với số. Sửa bằng int(gia) + 5000.' },
      { type: 'table', head: ['Loại lỗi', 'Thường là do'], rows: [
        ['<code>SyntaxError</code>', 'Thiếu dấu ngoặc, dấu nháy hoặc dấu hai chấm'],
        ['<code>NameError</code>', 'Gõ sai tên biến, hoặc quên nháy quanh chữ'],
        ['<code>TypeError</code>', 'Trộn chữ với số'],
        ['<code>ValueError</code>', 'Đổi thành số một chuỗi còn lẫn chữ hoặc dấu chấm'],
        ['<code>IndentationError</code>', 'Thụt đầu dòng sai']
      ] },
      { type: 'callout', tone: 'tip', title: 'Trang này dịch lỗi cho bạn', text: 'Mỗi lần code hỏng, ô chấm bài giải thích bằng tiếng Việt và cho xem thông báo gốc. Hãy tập đọc cả thông báo gốc, vì ngoài đời bạn chỉ có nó.' },
      { type: 'example', title: 'Con số tính đúng mà vẫn sai', text: 'Một shop tính tiền sau thuế: <code>tong = gia + gia * 8</code>. Code chạy ngon, không báo lỗi, và ra số tiền gấp chín lần. Đúng phải là <code>gia * 0.08</code>. Máy chỉ báo khi không hiểu lệnh, không báo khi lệnh vô lý. Vì vậy hãy ước lượng trước: thuế 8% của 100 nghìn là 8 nghìn, ra 800 nghìn thì biết ngay là hỏng.' }
    ],
    keyPoints: [
      'Dấu = nghĩa là cất giá trị vào biến. Chương trình chạy từ trên xuống.',
      'f"..." chèn giá trị vào câu. print giúp bạn nhìn thấy bên trong chương trình.',
      'Chữ và số là hai loại khác nhau. Đổi bằng int, float, str.',
      'Gặp lỗi: đọc loại lỗi, số dòng, rồi xem dòng đó và dòng phía trên.',
      'Code chạy được chưa chắc đúng. Ước lượng kết quả trước khi chạy.'
    ],
    resources: [
      { title: 'The Python Tutorial, chương 3', url: 'https://docs.python.org/3/tutorial/introduction.html', note: 'Tài liệu chính thức; tiếng Anh' }
    ],
    updated: '2026-12'
  },

  't6-b2': {
    duration: 12,
    summary: 'Gói một quy tắc thành hàm để dùng đi dùng lại, và dùng điều kiện để chương trình biết rẽ nhánh. Chỗ dễ sai nhất là ngay tại mốc.',
    goals: [
      'Viết hàm có tham số và trả về kết quả',
      'Phân biệt return với print',
      'Dùng if, elif, else và kiểm tra đúng tại các mốc'
    ],
    blocks: [
      { type: 'p', text: 'Quy tắc “đơn từ 500 nghìn thì miễn phí giao hàng” dùng ở trang giỏ hàng, trong hóa đơn, trong báo cáo. Chép lại ba lần thì khi đổi mốc bạn phải sửa ba chỗ, và sẽ quên một chỗ. Hãy gói nó vào một <strong>hàm</strong>.' },

      { type: 'h', text: 'Hàm: đưa vào, trả ra' },
      { type: 'code', lang: 'python', code: `def thanh_tien(gia, so_luong):
    tong = gia * so_luong
    return tong

print(thanh_tien(45000, 3))
print(thanh_tien(12000, 10))`, out: `135000
120000` },
      { type: 'list', items: [
        '<code>def</code> khai báo hàm, theo sau là tên và các <strong>tham số</strong> trong ngoặc. Cuối dòng có dấu hai chấm.',
        'Các dòng bên trong <strong>thụt vào 4 dấu cách</strong>. Python dựa vào phần thụt này để biết hàm kết thúc ở đâu.',
        '<code>return</code> trả kết quả ra ngoài và kết thúc hàm ngay tại đó.',
        'Khai báo hàm chưa làm gì cả. Phải <strong>gọi</strong> nó: <code>thanh_tien(45000, 3)</code>.'
      ] },
      { type: 'analogy', text: 'Hàm giống máy xay sinh tố. Bạn chỉ cần biết bỏ gì vào và nhận được gì ra. Người khác dùng máy mà không cần biết bên trong có mấy lưỡi dao.' },

      { type: 'h', text: 'return khác print' },
      { type: 'p', text: 'Đây là chỗ người mới nhầm nhiều nhất. <code>print</code> cho <em>mắt bạn</em> thấy kết quả. <code>return</code> đưa kết quả cho <em>phần còn lại của chương trình</em> dùng tiếp.' },
      { type: 'code', lang: 'python', code: `def cong_print(a, b):
    print(a + b)

def cong_return(a, b):
    return a + b

x = cong_print(2, 3)
y = cong_return(2, 3)
print("x là", x)
print("y là", y)`, out: `5
x là None
y là 5`, caption: 'Hàm không có return thì trả về None, nghĩa là “không có gì”.' },
      { type: 'p', text: 'Mọi bài tập từ đây đều chấm bằng cách gọi hàm của bạn với nhiều giá trị rồi so kết quả trả về. Dùng <code>print</code> thay <code>return</code> thì luôn trượt.' },

      { type: 'h', text: 'Rẽ nhánh với if' },
      { type: 'code', lang: 'python', code: `def phi_giao(tien_hang):
    if tien_hang >= 500000:
        return 0
    elif tien_hang >= 200000:
        return 15000
    else:
        return 30000

print(phi_giao(500000), phi_giao(499999), phi_giao(50000))`, out: '0 15000 30000' },
      { type: 'p', text: 'Python xét từ trên xuống và <strong>dừng ở nhánh đúng đầu tiên</strong>. Vì vậy nhánh <code>elif</code> không cần viết “và nhỏ hơn 500000”: đi tới đó nghĩa là điều kiện trên đã sai. Đảo hai nhánh đầu cho nhau thì đơn 600 nghìn sẽ rơi vào mức 15.000.' },
      { type: 'table', head: ['Viết', 'Nghĩa'], rows: [
        ['<code>a == b</code>', 'Bằng nhau (hai dấu =)'],
        ['<code>a != b</code>', 'Khác nhau'],
        ['<code>a &gt;= b</code>', 'Lớn hơn hoặc bằng'],
        ['<code>x and y</code>', 'Cả hai cùng đúng'],
        ['<code>x or y</code>', 'Ít nhất một cái đúng'],
        ['<code>not x</code>', 'Ngược lại'],
        ['<code>"a" in "ba"</code>', 'Có chứa']
      ] },
      { type: 'p', text: 'Kết quả của phép so sánh là <code>True</code> hoặc <code>False</code>, và bạn trả về thẳng được: <code>return tuoi &gt;= 18</code>. Không cần viết <code>if tuoi &gt;= 18: return True else: return False</code>.' },

      { type: 'h', text: 'Lỗi hay nằm ngay tại mốc' },
      { type: 'example', title: 'Đúng 500 nghìn thì sao?', text: 'Thông báo ghi “miễn phí giao hàng cho đơn <strong>từ</strong> 500 nghìn”. Code viết <code>tien_hang &gt; 500000</code>. Thử với 600 nghìn đúng, 300 nghìn đúng, cả tháng không ai thấy gì. Rồi một khách mua đúng 500.000 đồng và bị tính 15.000 phí giao. Luôn thử ba giá trị: ngay dưới mốc, đúng mốc, ngay trên mốc.' },
      { type: 'callout', tone: 'note', title: 'Đọc kỹ chữ trong đề', text: '“Từ 500” và “ít nhất 500” là <code>&gt;=</code>. “Trên 500”, “hơn 500” là <code>&gt;</code>. “Dưới 500” là <code>&lt;</code>. “Tối đa 500”, “không quá 500” là <code>&lt;=</code>. Khách hàng nói mơ hồ thì hỏi lại, đừng tự chọn.' },

      { type: 'h', text: 'Chia bậc: tính từng phần' },
      { type: 'p', text: 'Tiền điện, thuế thu nhập, hoa hồng thường tính lũy tiến: mỗi phần tính theo giá của bậc đó, không phải cả số lượng theo một giá. <code>min</code> và <code>max</code> giúp viết gọn:' },
      { type: 'code', lang: 'python', code: `# Hoa hồng: 10 triệu đầu 5%, phần vượt 8%
def hoa_hong(doanh_so):
    phan_dau = min(doanh_so, 10_000_000)
    phan_vuot = max(doanh_so - 10_000_000, 0)
    return phan_dau * 0.05 + phan_vuot * 0.08

print(hoa_hong(8_000_000))
print(hoa_hong(12_000_000))`, out: `400000.0
660000.0` }
    ],
    keyPoints: [
      'Hàm gói một quy tắc để dùng lại: nhận tham số, trả kết quả bằng return.',
      'print cho mắt xem, return cho chương trình dùng. Không có return thì hàm trả về None.',
      'if xét từ trên xuống, dừng ở nhánh đúng đầu tiên.',
      'Luôn thử ngay dưới mốc, đúng mốc và ngay trên mốc.',
      'Bậc lũy tiến: tính từng phần theo giá của bậc đó.'
    ],
    resources: [
      { title: 'More Control Flow Tools, The Python Tutorial', url: 'https://docs.python.org/3/tutorial/controlflow.html', note: 'Tài liệu chính thức về if, for và hàm; tiếng Anh' }
    ],
    updated: '2026-12'
  },

  't6-b3': {
    duration: 13,
    summary: 'Danh sách chứa nhiều giá trị, vòng lặp làm cùng một việc cho từng giá trị. Ba khuôn mẫu cộng dồn, lọc và biến đổi giải quyết phần lớn việc xử lý dữ liệu.',
    goals: [
      'Tạo danh sách, lấy phần tử theo vị trí và cắt khúc',
      'Viết ba khuôn vòng lặp: cộng dồn, lọc, biến đổi',
      'Xử lý đúng danh sách rỗng và phần tử lạ'
    ],
    blocks: [
      { type: 'p', text: 'Một đơn hàng thì tính tay được. Ba nghìn đơn thì không. Vòng lặp là lúc máy tính bắt đầu đáng tiền: bạn viết cách làm cho một phần tử, máy làm cho tất cả.' },

      { type: 'h', text: 'Danh sách và vị trí' },
      { type: 'code', lang: 'python', code: `don = [450000, 320000, 1250000, 275000]
print(don[0])     # phần tử đầu, vị trí 0
print(don[-1])    # phần tử cuối
print(don[1:3])   # từ vị trí 1 tới TRƯỚC vị trí 3
print(len(don))   # có mấy phần tử
don.append(690000)
print(sum(don), max(don))`, out: `450000
275000
[320000, 1250000]
4
2985000 1250000` },
      { type: 'p', text: 'Python đếm <strong>từ 0</strong>. Danh sách 4 phần tử có vị trí 0, 1, 2, 3, nên <code>don[4]</code> báo lỗi <code>IndexError</code>. Khi cắt khúc, vị trí cuối không được lấy: <code>don[1:3]</code> có 3 trừ 1 bằng 2 phần tử.' },

      { type: 'h', text: 'Vòng lặp for' },
      { type: 'code', lang: 'python', code: `for tien in [450000, 320000]:
    phi = 0 if tien >= 400000 else 30000
    print(tien, "phí giao", phi)
print("xong")`, out: `450000 phí giao 0
320000 phí giao 30000
xong`, caption: 'Dòng thụt vào chạy một lần cho mỗi phần tử. Dòng cuối không thụt vào nên chỉ chạy một lần, sau khi lặp xong.' },
      { type: 'p', text: 'Cần lặp theo số thì dùng <code>range</code>: <code>range(5)</code> cho 0, 1, 2, 3, 4. <code>range(0, 10, 3)</code> cho 0, 3, 6, 9. Cần cả vị trí lẫn giá trị thì dùng <code>enumerate(don)</code>.' },

      { type: 'h', text: 'Ba khuôn mẫu dùng cả đời' },
      { type: 'code', lang: 'python', code: `don = [450000, 320000, 1250000, 275000]

# 1. Cộng dồn: tạo biến trước vòng lặp, cập nhật bên trong
tong = 0
for tien in don:
    tong = tong + tien

# 2. Lọc: tạo danh sách rỗng, chỉ thêm cái đạt điều kiện
lon = []
for tien in don:
    if tien >= 400000:
        lon.append(tien)

# 3. Biến đổi: thêm kết quả đã tính của từng phần tử
co_thue = []
for tien in don:
    co_thue.append(round(tien * 1.08))

print(tong)
print(lon)
print(co_thue)`, out: `2295000
[450000, 1250000]
[486000, 345600, 1350000, 297000]` },
      { type: 'p', text: 'Khuôn 2 và 3 có cách viết gọn, gặp rất nhiều trong code của người khác và của AI: <code>[t for t in don if t &gt;= 400000]</code> và <code>[round(t * 1.08) for t in don]</code>. Đọc từ giữa: với mỗi <code>t</code> trong <code>don</code>, nếu đạt điều kiện, thì lấy phần viết ở đầu.' },
      { type: 'analogy', text: 'Ba khuôn giống ba việc ở quầy thu ngân: cộng dồn là đếm tiền cuối ngày, lọc là nhặt riêng các hóa đơn trên 400 nghìn, biến đổi là đóng dấu lên từng tờ. Gặp bài toán mới, hỏi trước: mình đang đếm, đang nhặt hay đang đóng dấu?' },

      { type: 'h', text: 'Hai cái bẫy của vòng lặp' },
      { type: 'code', lang: 'python', code: `def trung_binh_hong(ds):
    tong = 0
    for x in ds:
        tong = tong + x
        return tong / len(ds)

print(trung_binh_hong([10, 20, 30]))`, out: '3.3333333333333335', caption: 'return bị thụt vào trong vòng lặp nên hàm dừng ngay ở phần tử đầu. Đẩy nó ra ngang với for là đúng.' },
      { type: 'p', text: 'Cái bẫy thứ hai là <strong>danh sách rỗng</strong>. Tháng chưa có đơn nào thì <code>len(ds)</code> bằng 0 và phép chia làm chương trình chết. Quyết định trước hàm trả về gì trong trường hợp đó.' },
      { type: 'example', title: 'Báo cáo chết lúc nửa đêm', text: 'Một chương trình gửi báo cáo tự động mỗi tối chạy ổn sáu tháng, rồi dừng đúng mùng Một Tết. Hôm đó không có đơn nào, danh sách rỗng, chia cho 0. Không ai phát hiện tới tận mùng Sáu. Hai dòng <code>if len(ds) == 0: return 0</code> là đủ.' },
      { type: 'callout', tone: 'warn', title: 'Đừng xóa phần tử khi đang lặp', text: 'Gọi <code>ds.remove(x)</code> ngay trong <code>for x in ds</code> làm vòng lặp nhảy cóc qua phần tử kế tiếp. Hãy tạo danh sách mới chỉ gồm cái muốn giữ.' },
      { type: 'code', lang: 'python', code: `ds = ["", "", "Lan"]
for x in ds:
    if x == "":
        ds.remove(x)
print(ds)`, out: `['', 'Lan']`, caption: 'Vẫn còn sót một chuỗi rỗng.' }
    ],
    keyPoints: [
      'Vị trí đếm từ 0, phần tử cuối là [-1], cắt khúc không lấy vị trí cuối.',
      'Ba khuôn: cộng dồn, lọc, biến đổi. Tạo biến trước vòng lặp, cập nhật bên trong.',
      'Để ý return nằm trong hay ngoài vòng lặp.',
      'Luôn hỏi: danh sách rỗng thì sao?',
      'Tạo danh sách mới thay vì xóa trong lúc lặp.'
    ],
    resources: [
      { title: 'Data Structures, The Python Tutorial', url: 'https://docs.python.org/3/tutorial/datastructures.html', note: 'Tài liệu chính thức về danh sách và từ điển; tiếng Anh' }
    ],
    updated: '2026-12'
  },

  't6-b4': {
    duration: 14,
    summary: 'Từ điển lưu dữ liệu có tên, giống một dòng trong bảng. Cùng với CSV và JSON, nó cho bạn đọc file thật, gom nhóm và tính tổng.',
    goals: [
      'Dùng từ điển để lưu một bản ghi và để gom nhóm',
      'Đọc file CSV thành danh sách bản ghi và làm sạch từng ô',
      'Lấy dữ liệu nằm sâu trong JSON mà API trả về'
    ],
    blocks: [
      { type: 'p', text: 'Danh sách <code>["M001", "Quận 1", 450000]</code> bắt bạn nhớ vị trí 2 là số tiền. <strong>Từ điển</strong> thì gọi bằng tên. Mọi thứ bạn làm từ [[t3]] trở đi, từ bảng dữ liệu tới câu trả lời của AI, đều đi qua từ điển.' },

      { type: 'h', text: 'Từ điển: gọi bằng tên' },
      { type: 'code', lang: 'python', code: `don = {"ma": "M001", "chi_nhanh": "Quận 1", "tien": 450000}
print(don["tien"])
don["trang_thai"] = "Xong"          # thêm một mục
print(don.get("ghi_chu", "không có"))  # khóa có thể thiếu
print("ma" in don)`, out: `450000
không có
True` },
      { type: 'p', text: 'Bên trái dấu hai chấm là <strong>khóa</strong>, bên phải là <strong>giá trị</strong>. Lấy khóa không tồn tại bằng <code>don["ghi_chu"]</code> thì chương trình dừng với <code>KeyError</code>. Dùng <code>.get(khóa, giá trị thay thế)</code> khi thiếu là chuyện bình thường. Còn khi thiếu là <em>bất thường</em>, cứ để nó báo lỗi: lỗi ồn ào tốt hơn con số sai lặng lẽ.' },

      { type: 'h', text: 'Gom nhóm và đếm' },
      { type: 'p', text: 'Đây là khuôn mẫu thứ tư, sau ba khuôn ở [[t6-b3]]. Nó chính là “tổng theo chi nhánh” mà bạn từng nhờ AI làm ở [[t2-b7]]:' },
      { type: 'code', lang: 'python', code: `cac_don = [
    {"cn": "Quận 1", "tien": 450000},
    {"cn": "Thủ Đức", "tien": 320000},
    {"cn": "Quận 1", "tien": 1250000},
]
tong = {}
for d in cac_don:
    cn = d["cn"]
    tong[cn] = tong.get(cn, 0) + d["tien"]

for cn, tien in tong.items():
    print(cn, tien)`, out: `Quận 1 1700000
Thủ Đức 320000`, caption: 'tong.get(cn, 0) nghĩa là: lấy tổng đang có, chưa có thì bắt đầu từ 0.' },

      { type: 'h', text: 'Đọc file CSV' },
      { type: 'p', text: 'CSV là bảng tính lưu dưới dạng chữ: mỗi dòng một bản ghi, các ô cách nhau bằng dấu phẩy. Excel và Google Sheets đều xuất được. Thư viện <code>csv</code> có sẵn trong Python:' },
      { type: 'code', lang: 'python', files: { 'don.csv': 'ma,cn,tien\nM001,Quận 1,450000\nM002, Thủ Đức ,"1.250.000"\n' }, code: `import csv

with open("don.csv", encoding="utf-8") as f:
    cac_don = list(csv.DictReader(f))

print(cac_don[1])
tien = int(cac_don[1]["tien"].replace(".", ""))
print(tien, repr(cac_don[1]["cn"].strip()))`, out: `{'ma': 'M002', 'cn': ' Thủ Đức ', 'tien': '1.250.000'}
1250000 'Thủ Đức'` },
      { type: 'list', items: [
        '<code>with open(...)</code> mở file và tự đóng khi xong. Luôn ghi <code>encoding="utf-8"</code> để tiếng Việt không thành ký tự lạ. File lưu từ Excel đôi khi cần <code>"utf-8-sig"</code>.',
        '<code>DictReader</code> dùng dòng đầu làm khóa, mỗi dòng sau thành một từ điển.',
        '<strong>Mọi ô đọc ra đều là chữ</strong>, kể cả số tiền. Phải tự đổi và tự dọn khoảng trắng.'
      ] },
      { type: 'callout', tone: 'tip', title: 'repr cho thấy thứ mắt không thấy', text: 'In <code>" Thủ Đức "</code> bằng <code>print</code> thì trông bình thường. In <code>repr(...)</code> thì dấu nháy hiện ra và bạn thấy ngay khoảng trắng thừa. Hai nhóm trùng tên trong báo cáo thường là vì vậy.' },

      { type: 'h', text: 'JSON: hộp lồng trong hộp' },
      { type: 'p', text: 'JSON là cách các dịch vụ trao đổi dữ liệu, và là thứ API của mô hình AI trả về. Đọc vào Python, nó thành từ điển và danh sách lồng nhau. Muốn lấy thứ nằm sâu bên trong, đi từng lớp một:' },
      { type: 'code', lang: 'python', code: `import json

chuoi = '{"khach": {"ten": "Lan"}, "mon": [{"ten": "áo", "sl": 2}, {"ten": "nón", "sl": 1}]}'
d = json.loads(chuoi)          # chữ -> từ điển
print(d["khach"]["ten"])
print(d["mon"][0]["ten"])
print(sum(m["sl"] for m in d["mon"]))
print(json.dumps(d["khach"], ensure_ascii=False))   # từ điển -> chữ`, out: `Lan
áo
3
{"ten": "Lan"}` },
      { type: 'example', title: 'Gỡ một cục JSON lạ', text: 'Đừng cố đọc cả cục. In từng lớp: <code>print(type(d))</code>, <code>print(d.keys())</code>, <code>print(type(d["mon"]), len(d["mon"]))</code>, <code>print(d["mon"][0])</code>. Bốn dòng đó đủ để hiểu hầu hết các câu trả lời của API, kể cả loại bạn chưa gặp bao giờ.' }
    ],
    keyPoints: [
      'Từ điển lưu giá trị theo tên. Danh sách các từ điển chính là một cái bảng.',
      '.get khi thiếu là bình thường, [...] khi thiếu là bất thường và cần báo lỗi.',
      'Gom nhóm: tong[k] = tong.get(k, 0) + giá trị.',
      'Đọc CSV ra toàn chữ. Dọn khoảng trắng và đổi sang số trước khi tính.',
      'JSON là hộp lồng hộp. In từng lớp để tìm đường đi.'
    ],
    resources: [
      { title: 'csv: CSV File Reading and Writing', url: 'https://docs.python.org/3/library/csv.html', note: 'Tài liệu chính thức; tiếng Anh' },
      { title: 'json: JSON encoder and decoder', url: 'https://docs.python.org/3/library/json.html', note: 'Tài liệu chính thức; tiếng Anh' }
    ],
    updated: '2026-12'
  },

  't6-b5': {
    duration: 14,
    summary: 'AI viết code rất nhanh và sai rất khéo. Bài này dạy cách tìm lỗi, viết phép thử, bắt ngoại lệ và nghiệm thu code do AI viết.',
    goals: [
      'Tìm lỗi có phương pháp thay vì sửa mò',
      'Viết phép thử bắt được code sai, kể cả ở ca biên',
      'Dùng try/except đúng chỗ, không nuốt lỗi',
      'Giao việc viết code cho AI và nghiệm thu bằng phép thử'
    ],
    blocks: [
      { type: 'p', text: 'Từ giờ bạn sẽ nhờ AI viết phần lớn code dài. Câu hỏi không còn là “viết sao cho chạy”, mà là “<strong>làm sao biết nó đúng</strong>”. Đây vẫn là nghiệm thu, giống [[t2-b8]], chỉ khác là lần này máy chấm giúp bạn.' },

      { type: 'h', text: 'Tìm lỗi có phương pháp' },
      { type: 'steps', items: [
        { title: 'Làm lỗi lặp lại được', text: 'Tìm đầu vào nhỏ nhất vẫn gây ra lỗi. Ba dòng dữ liệu dễ soi hơn ba nghìn dòng.' },
        { title: 'Đoán trước, rồi in ra xem', text: 'Viết ra bạn nghĩ biến đang là gì, rồi <code>print</code> nó. Chỗ đoán khác thực tế là chỗ có lỗi.' },
        { title: 'Chia đôi', text: 'Nửa đầu chương trình cho kết quả đúng chưa? Rồi thì lỗi nằm ở nửa sau. Lặp lại vài lần là tới nơi.' },
        { title: 'Sửa một chỗ, chạy lại', text: 'Sửa ba chỗ cùng lúc thì không biết chỗ nào có tác dụng, và có thể vừa thêm lỗi mới.' }
      ] },

      { type: 'h', text: 'assert: phép thử một dòng' },
      { type: 'p', text: '<code>assert điều_kiện, "lời nhắn"</code> không làm gì nếu điều kiện đúng, và dừng chương trình nếu sai. Viết vài dòng assert là bạn có bộ thử chạy trong chớp mắt, chạy lại bao nhiêu lần cũng được:' },
      { type: 'code', lang: 'python', code: `def phi_giao(tien):
    return 0 if tien >= 500000 else 30000

assert phi_giao(600000) == 0, "đơn lớn"
assert phi_giao(100000) == 30000, "đơn nhỏ"
assert phi_giao(500000) == 0, "đúng mốc"
assert phi_giao(499999) == 30000, "ngay dưới mốc"
print("Mọi phép thử đều qua")`, out: 'Mọi phép thử đều qua' },
      { type: 'p', text: 'Thử những gì? Danh sách này bắt được phần lớn lỗi:' },
      { type: 'table', head: ['Loại ca', 'Ví dụ'], rows: [
        ['Thường', 'Dữ liệu hay gặp nhất, bạn tự tính được đáp án'],
        ['Rỗng', '<code>[]</code>, <code>""</code>, file không có dòng nào'],
        ['Một phần tử', '<code>[5]</code>'],
        ['Đúng mốc', '500000 khi quy tắc nói “từ 500000”'],
        ['Trùng nhau', '<code>[3, 3, 3]</code>'],
        ['Âm hoặc 0', 'Tiền hoàn lại, số lượng 0'],
        ['Bẩn', 'Khoảng trắng thừa, chữ hoa chữ thường, “1.250.000 đ”']
      ] },
      { type: 'callout', tone: 'warn', title: 'Phép thử chỉ tốt khi nó bắt được code sai', text: 'Viết xong phép thử, hãy cố tình làm hỏng hàm (đổi <code>&gt;=</code> thành <code>&gt;</code>). Phép thử vẫn qua hết? Nghĩa là nó chưa canh được chỗ đó.' },

      { type: 'h', text: 'try/except: chỉ bắt lỗi bạn biết' },
      { type: 'code', lang: 'python', code: `def doc_tuoi(s):
    try:
        return int(s)
    except ValueError:
        return None

print(doc_tuoi("25"), doc_tuoi("hai lăm"))`, out: '25 None' },
      { type: 'p', text: 'Dùng nó khi lỗi là chuyện <em>đã lường trước</em>: người dùng gõ sai, mạng đứt, AI trả về JSON hỏng. Ghi rõ loại lỗi. Viết <code>except:</code> trống rồi <code>pass</code> thì mọi lỗi, kể cả lỗi gõ sai tên biến, đều biến mất không dấu vết.' },

      { type: 'h', text: 'Nhờ AI viết code rồi nghiệm thu' },
      { type: 'prompt',
        bad: 'Viết hàm Python tính trung bình đơn hàng.',
        good: `Viết hàm Python gia_tri_trung_binh(don) với don là danh sách từ điển, mỗi từ điển có "tien" (số nguyên) và "trang_thai".
- Chỉ tính đơn có trang_thai là "Xong", không phân biệt hoa thường, bỏ khoảng trắng thừa.
- Không có đơn nào hợp lệ thì trả về 0.
- Không thay đổi danh sách đầu vào. Không dùng thư viện ngoài.
Ví dụ: [{"tien": 100, "trang_thai": "Xong"}, {"tien": 300, "trang_thai": " xong "}, {"tien": 999, "trang_thai": "Hủy"}] trả về 200.
Sau hàm, viết 5 phép thử assert, gồm ca rỗng và ca không có đơn nào hợp lệ.`,
        why: 'Nói rõ tên hàm, dạng đầu vào, quy tắc cho chỗ bẩn, ca rỗng và một ví dụ có đáp án. Đây cũng chính là những thứ bạn sẽ dùng để kiểm tra lại.' },
      { type: 'steps', items: [
        { title: 'Tự viết 3 phép thử trước khi xem code', text: 'Phép thử do AI viết dễ mắc cùng một hiểu lầm với code do AI viết.' },
        { title: 'Chạy', text: 'Không qua thì dán nguyên thông báo lỗi và ca hỏng cho AI, đừng chỉ nói “bị lỗi”.' },
        { title: 'Đọc từng dòng', text: 'Dòng nào không giải thích được thì hỏi nó. Để ý lệnh xóa file, gửi dữ liệu ra ngoài, và thư viện lạ.' },
        { title: 'Kiểm tra tên thư viện', text: 'AI có thể bịa ra tên thư viện nghe rất thật, và kẻ xấu có thể đăng ký đúng cái tên đó. Tra trên pypi.org trước khi cài.' }
      ] },
      { type: 'example', title: 'Đúng với mọi ví dụ, trừ ngày cuối tháng', text: 'AI viết hàm lấy “đơn 7 ngày gần nhất” bằng <code>ngay - 7</code> trên số ngày trong tháng. Chạy thử ngày 20 thì đúng. Ngày 3 thì ra âm 4, không có đơn nào, và báo cáo ghi doanh thu bằng 0. Người viết phép thử chỉ cần nghĩ tới một ca: đầu tháng.' }
    ],
    keyPoints: [
      'Tìm lỗi: thu nhỏ đầu vào, đoán rồi in ra, chia đôi, sửa một chỗ mỗi lần.',
      'Phép thử tốt gồm ca thường, rỗng, một phần tử, đúng mốc, trùng và bẩn.',
      'Phép thử không bắt được code cố tình làm hỏng thì chưa đủ.',
      'Chỉ bắt loại lỗi bạn đã lường trước. Đừng nuốt lỗi.',
      'Code AI viết: tự viết phép thử trước, chạy, đọc từng dòng, tra tên thư viện.'
    ],
    resources: [
      { title: 'Errors and Exceptions, The Python Tutorial', url: 'https://docs.python.org/3/tutorial/errors.html', note: 'Tài liệu chính thức; tiếng Anh' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
