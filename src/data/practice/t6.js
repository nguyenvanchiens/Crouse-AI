// Chương 3: lỗi hay gặp, câu hỏi, đề thi và dự án. Bài tập nằm ở t6-ex.js.
import ex from './t6-ex.js';

const more = {
  't6-b1': {
    mistakes: [
      { wrong: 'Nhìn thấy chữ đỏ là đóng lại, hoặc sửa đại vài chỗ.', fix: 'Đọc dòng cuối của thông báo: nó nói loại lỗi. Rồi tìm số dòng. Hai thông tin đó giải quyết phần lớn lỗi.' },
      { wrong: 'Viết <code>"45000" * 3</code> và nhận về <code>450004500045000</code>.', fix: 'Có nháy là chữ. Nhân chữ với 3 là lặp ba lần. Bỏ nháy, hoặc đổi bằng <code>int(...)</code>.' },
      { wrong: 'Viết <code>0,08</code> theo thói quen.', fix: 'Python hiểu đó là hai số 0 và 8. Dùng dấu chấm: <code>0.08</code>.' }
    ],
    quiz: [
      { q: 'Sau ba dòng <code>a = 5</code>, <code>b = a</code>, <code>a = 9</code>, biến <code>b</code> bằng mấy?', options: ['5', '9', '14', 'Báo lỗi vì a đã thay đổi'], answer: 0, explain: 'Lệnh b = a lấy giá trị của a tại lúc đó, là 5. Sau này a đổi thì b không đổi theo.', wrong: [null, 'b nhận giá trị 5 lúc gán, không dính liền với a về sau.', 'Không có phép cộng nào ở đây.', 'Gán lại một biến là chuyện bình thường.'], see: 'Biến: cái hộp có dán nhãn' },
      { q: '<code>print("2" + "3")</code> in ra gì?', options: ['5', '23', '6', 'Báo lỗi vì không cộng được chữ với chữ'], answer: 1, explain: 'Có nháy là chữ. Cộng hai chuỗi là nối chúng lại.', wrong: ['Phải là int("2") + int("3") mới ra 5.', null, 'Không có phép nhân ở đây.', 'Cộng chữ với chữ thì được, nó nối lại. Cộng chữ với số mới báo lỗi.'], see: 'Chữ và cách ghép chữ với số' },
      { q: 'Câu <code>print("Tổng: {tong}")</code> in ra đúng nguyên chữ <code>{tong}</code>. Thiếu gì?', options: ['Dấu ngoặc tròn quanh tong', 'Lệnh str(tong) ở dòng trên', 'Chữ f ngay trước dấu nháy', 'Dấu phẩy giữa chữ và biến, vì print chỉ nhận một thứ'], answer: 2, explain: 'Không có f thì ngoặc nhọn chỉ là ký tự bình thường.', wrong: ['Ngoặc nhọn đã đúng, chỉ thiếu tín hiệu để Python thay giá trị vào.', 'f-string tự đổi số thành chữ.', null, 'print nhận được nhiều thứ, nhưng ở đây ngoặc nhọn đang nằm trong chuỗi.'], see: 'Chữ và cách ghép chữ với số' },
      { q: 'Thông báo: <code>NameError: name \'tongg\' is not defined</code>, dòng 7. Việc đầu tiên nên làm?', options: ['Cài lại Python', 'Xóa dòng 7', 'Thêm dòng tongg = 0 ở đầu chương trình cho hết lỗi', 'Xem dòng 7 có gõ sai tên biến không'], answer: 3, explain: 'NameError hầu hết là gõ sai tên hoặc dùng biến trước khi tạo. Ở đây thừa một chữ g.', wrong: ['Python vẫn đang chạy tốt, chính nó báo lỗi cho bạn.', 'Dòng đó có thể là dòng quan trọng nhất.', 'Hết thông báo nhưng kết quả sai lặng lẽ, còn tệ hơn.', null], see: 'Đọc thông báo lỗi' },
      { q: '<code>int("1.250.000")</code> báo lỗi gì, và sửa sao?', options: ['ValueError, bỏ dấu chấm trước khi đổi', 'TypeError, thêm nháy đơn', 'SyntaxError, đổi dấu chấm thành dấu phẩy rồi đổi lại', 'Không lỗi, ra 1250000'], answer: 0, explain: 'Python không biết dấu chấm ngăn nghìn. Dùng .replace(".", "") trước.', wrong: [null, 'Đã có nháy rồi, vấn đề là ký tự bên trong.', 'Dấu phẩy cũng không đổi được. Và câu lệnh viết đúng cú pháp.', 'Python không tự đoán đó là dấu ngăn nghìn.'], see: 'Đọc thông báo lỗi' },
      { q: 'Code tính lương ra 850 triệu cho một nhân viên bán hàng, không có lỗi nào. Nên nghĩ gì?', options: ['Không báo lỗi thì đúng rồi', 'Công thức có thể sai, thử tính tay một ca', 'Máy bị nhiễm virus', 'Python làm tròn sai ở các số lớn hơn một triệu'], answer: 1, explain: 'Máy chỉ báo khi không hiểu lệnh. Con số vô lý là lời cảnh báo duy nhất bạn nhận được.', wrong: ['Chạy được và đúng là hai chuyện khác nhau.', null, 'Hãy nghi công thức trước.', 'Python tính số nguyên chính xác ở mọi độ lớn.'], see: 'Đọc thông báo lỗi' }
    ]
  },
  't6-b2': {
    mistakes: [
      { wrong: 'Dùng <code>print</code> trong hàm thay cho <code>return</code>.', fix: 'Thấy số hiện ra tưởng là xong, nhưng nơi gọi hàm nhận về <code>None</code>. Hàm tính toán thì phải <code>return</code>.' },
      { wrong: 'Xếp mốc nhỏ trước: <code>if x &gt;= 200000 ... elif x &gt;= 500000</code>.', fix: 'Nhánh dưới không bao giờ tới lượt. Với <code>&gt;=</code>, xét mốc lớn trước.' },
      { wrong: 'Chỉ thử một ca giữa khoảng rồi kết luận hàm đúng.', fix: 'Lỗi nằm tại mốc. Thử ngay dưới, đúng, và ngay trên mốc.' }
    ],
    quiz: [
      { q: 'Hàm <code>def f(x): x * 2</code> (không có return). <code>print(f(4))</code> in ra gì?', options: ['8', 'Không in gì', 'None', 'Báo lỗi vì hàm nào cũng bắt buộc phải có return'], answer: 2, explain: 'Hàm tính xong rồi bỏ kết quả đi. Không có return thì trả về None.', wrong: ['Phép nhân có chạy, nhưng kết quả không được trả ra ngoài.', 'print vẫn in, và thứ nó nhận được là None.', null, 'return không bắt buộc, chỉ là thiếu nó thì hàm trả về None.'], see: 'return khác print' },
      { q: 'Quy định: “khách dưới 18 tuổi cần phụ huynh”. Điều kiện nào đúng?', options: ['tuoi <= 18', 'tuoi != 18', 'not tuoi < 18', 'tuoi < 18'], answer: 3, explain: '“Dưới 18” không gồm 18.', wrong: ['Người đúng 18 tuổi bị bắt có phụ huynh, sai quy định.', 'Điều này đúng với mọi tuổi trừ 18.', 'Đây là từ 18 trở lên, ngược hẳn.', null], see: 'Lỗi hay nằm ngay tại mốc' },
      { q: 'Trong một chuỗi if / elif / else, nếu hai điều kiện cùng đúng thì sao?', options: ['Chỉ nhánh đúng đầu tiên chạy', 'Cả hai nhánh đều chạy', 'Chỉ nhánh cuối cùng chạy', 'Python báo lỗi vì hai điều kiện mâu thuẫn'], answer: 0, explain: 'Python xét từ trên xuống và dừng ở nhánh đúng đầu tiên. Vì vậy thứ tự các mốc rất quan trọng.', wrong: [null, 'Muốn cả hai cùng chạy thì dùng hai khối if riêng.', 'Nhánh trên được ưu tiên, không phải nhánh dưới.', 'Hai điều kiện cùng đúng là chuyện bình thường.'], see: 'Rẽ nhánh với if' },
      { q: 'Vì sao nên gói quy tắc tính phí vào một hàm?', options: ['Để chương trình chạy nhanh hơn', 'Đổi quy tắc thì chỉ sửa một chỗ', 'Vì Python bắt buộc', 'Để người khác không đọc được cách tính của mình'], answer: 1, explain: 'Một quy tắc, một nơi. Ngoài ra bạn còn thử riêng được hàm đó.', wrong: ['Tốc độ gần như không đổi.', null, 'Không bắt buộc, chương trình ngắn vẫn chạy được không cần hàm.', 'Hàm giúp người khác dễ đọc hơn.'], see: 'Hàm: đưa vào, trả ra' },
      { q: 'Thuế lũy tiến: 5 triệu đầu 5%, phần vượt 10%. Thu nhập 8 triệu thì nộp bao nhiêu?', options: ['800.000 đồng', '400.000 đồng', '550.000 đồng', '1.200.000 đồng, vì cộng cả hai mức lại với nhau'], answer: 2, explain: '5 triệu × 5% = 250.000, cộng 3 triệu × 10% = 300.000.', wrong: ['Đây là 10% của cả 8 triệu.', 'Đây là 5% của cả 8 triệu.', null, 'Đây là 15% của cả 8 triệu. Mỗi phần chỉ chịu một mức.'], see: 'Chia bậc: tính từng phần' },
      { q: 'Dòng <code>if x = 5:</code> báo lỗi. Vì sao?', options: ['Thiếu ngoặc tròn quanh điều kiện', 'x phải là chữ', 'Số 5 cần đặt trong nháy', 'Một dấu = là gán, so sánh phải dùng =='], answer: 3, explain: 'Python báo SyntaxError để bạn khỏi gán nhầm khi muốn so sánh.', wrong: ['Python không cần ngoặc quanh điều kiện.', 'x là kiểu gì cũng so sánh được.', 'Đặt nháy thì thành chữ "5", khác với số 5.', null], see: 'Rẽ nhánh với if' }
    ]
  },
  't6-b3': {
    mistakes: [
      { wrong: 'Thụt <code>return</code> vào trong vòng lặp.', fix: 'Hàm dừng ngay ở phần tử đầu. Đặt <code>return</code> ngang với <code>for</code>.' },
      { wrong: 'Tạo biến cộng dồn bên trong vòng lặp.', fix: '<code>tong = 0</code> nằm trong <code>for</code> thì mỗi vòng lại về 0. Đặt nó phía trên.' },
      { wrong: 'Quên danh sách có thể rỗng.', fix: 'Trước mỗi phép chia cho <code>len(ds)</code>, hỏi: nếu không có gì thì trả về gì?' }
    ],
    quiz: [
      { q: 'Với <code>ds = [10, 20, 30, 40]</code>, <code>ds[1:3]</code> là gì?', options: ['[20, 30]', '[10, 20, 30]', '[20, 30, 40]', '[10, 20], vì lấy ba phần tử rồi bỏ phần tử cuối'], answer: 0, explain: 'Từ vị trí 1 tới trước vị trí 3, nghĩa là vị trí 1 và 2.', wrong: [null, 'Bắt đầu ở vị trí 1, tức phần tử thứ hai.', 'Vị trí 3 không được lấy.', 'Bắt đầu từ vị trí 1, không phải 0.'], see: 'Danh sách và vị trí' },
      { q: 'Muốn lấy riêng những email có đuôi công ty từ một danh sách. Đây là khuôn nào?', options: ['Cộng dồn', 'Lọc', 'Biến đổi', 'Sắp xếp rồi lấy phần tử đầu tiên'], answer: 1, explain: 'Giữ lại phần tử đạt điều kiện, không thay đổi nó.', wrong: ['Cộng dồn cho ra một giá trị, như tổng hoặc số đếm.', null, 'Biến đổi cho ra danh sách cùng độ dài với các giá trị mới.', 'Sắp xếp vẫn giữ nguyên mọi phần tử.'], see: 'Ba khuôn mẫu dùng cả đời' },
      { q: 'Đoạn này in ra gì? <pre>tong = 0\nfor x in [1, 2, 3]:\n    tong = x\nprint(tong)</pre>', options: ['6', '0', '3', '1 rồi 2 rồi 3, mỗi số một dòng'], answer: 2, explain: 'Mỗi vòng ghi đè lên tong, nên còn lại số cuối. Muốn cộng phải viết tong = tong + x.', wrong: ['Muốn ra 6 phải cộng dồn: tong = tong + x.', 'tong đã bị gán lại trong vòng lặp.', null, 'print nằm ngoài vòng lặp nên chỉ chạy một lần.'], see: 'Ba khuôn mẫu dùng cả đời' },
      { q: 'Danh sách có 5 phần tử. Lệnh nào báo lỗi?', options: ['ds[0]', 'ds[-1]', 'ds[2:99]', 'ds[5]'], answer: 3, explain: 'Vị trí hợp lệ là 0 tới 4.', wrong: ['Đây là phần tử đầu tiên.', 'Đây là phần tử cuối cùng.', 'Cắt khúc vượt quá thì chỉ lấy tới hết, không báo lỗi.', null], see: 'Danh sách và vị trí' },
      { q: 'Vì sao không nên xóa phần tử trong lúc đang lặp qua chính danh sách đó?', options: ['Vòng lặp sẽ bỏ sót phần tử', 'Python cấm và luôn báo lỗi', 'Máy chạy chậm đi', 'Phần tử bị xóa vẫn còn nằm trong bộ nhớ nên tốn chỗ'], answer: 0, explain: 'Xóa một phần tử thì mọi phần tử sau dồn lên một chỗ, và vòng lặp nhảy qua mất một cái.', wrong: [null, 'Đáng sợ ở chỗ nó không báo lỗi.', 'Tốc độ không phải vấn đề chính.', 'Bộ nhớ không phải vấn đề ở đây.'], see: 'Hai cái bẫy của vòng lặp' },
      { q: '<code>[x * 2 for x in [1, 2, 3] if x > 1]</code> cho ra gì?', options: ['[2, 4, 6]', '[4, 6]', '[2, 3]', '[1, 4, 6], vì số 1 không đạt nên giữ nguyên'], answer: 1, explain: 'Lọc trước: còn 2 và 3. Rồi nhân đôi: 4 và 6.', wrong: ['Quên phần if: số 1 bị loại.', null, 'Quên phần nhân đôi.', 'Phần tử không đạt thì bị bỏ, không được giữ nguyên.'], see: 'Ba khuôn mẫu dùng cả đời' }
    ]
  },
  't6-b4': {
    mistakes: [
      { wrong: 'Cộng thẳng cột số tiền vừa đọc từ CSV.', fix: 'Mọi ô đọc ra là chữ. <code>"100" + "50"</code> ra <code>"10050"</code>. Đổi sang số trước.' },
      { wrong: 'Dùng <code>.get(..., 0)</code> ở mọi nơi cho đỡ lỗi.', fix: 'Nếu cột “tiền” bắt buộc phải có mà thiếu, <code>.get</code> biến lỗi dữ liệu thành doanh thu bằng 0. Để nó báo lỗi.' },
      { wrong: 'Lấy cứng phần tử đầu trong câu trả lời của API.', fix: 'Xét <code>type</code> của từng khối. Thứ tự và số khối có thể thay đổi.' }
    ],
    quiz: [
      { q: 'Khi nào nên dùng <code>d["tien"]</code> thay vì <code>d.get("tien", 0)</code>?', options: ['Khi muốn code ngắn hơn', 'Khi cột đó không bao giờ có số 0', 'Khi thiếu là bất thường và bạn muốn biết ngay', 'Luôn luôn, vì .get làm chương trình chạy chậm hơn hẳn'], answer: 2, explain: 'Một báo lỗi ồn ào tốt hơn một con số 0 lặng lẽ trong báo cáo.', wrong: ['Độ dài không phải lý do.', 'Giá trị 0 không liên quan, chuyện ở đây là khóa bị thiếu.', null, 'Chênh lệch tốc độ không đáng kể. .get rất hữu ích khi thiếu là bình thường.'], see: 'Từ điển: gọi bằng tên' },
      { q: 'Sau khi chạy <code>tong[cn] = tong.get(cn, 0) + 50</code> hai lần với <code>cn = "A"</code>, bắt đầu từ từ điển rỗng, ta có gì?', options: ['{"A": 50}', '{"A": 0}', 'KeyError', '{"A": 100}'], answer: 3, explain: 'Lần đầu 0 + 50, lần hai 50 + 50.', wrong: ['Lần hai cộng vào giá trị đang có chứ không ghi đè.', '0 chỉ là giá trị khởi đầu khi chưa có khóa.', '.get có giá trị thay thế nên không báo lỗi.', null], see: 'Gom nhóm và đếm' },
      { q: 'Báo cáo có hai nhóm trông giống hệt nhau là “Huế” và “Huế”. Nguyên nhân hay gặp nhất?', options: ['Một ô có khoảng trắng thừa', 'Từ điển bị lỗi khi có tiếng Việt', 'Python tự tách nhóm lớn', 'File có quá nhiều dòng nên từ điển bị chia thành hai phần'], answer: 0, explain: 'In repr(...) sẽ thấy "Huế" và "Huế ". Dùng .strip() khi đọc.', wrong: [null, 'Từ điển dùng tiếng Việt bình thường.', 'Python không tự tách nhóm.', 'Số dòng không ảnh hưởng tới khóa.'], see: 'Đọc file CSV' },
      { q: 'Đọc CSV bằng DictReader, ô số lượng ghi 3. Giá trị trong Python là gì?', options: ['Số 3', 'Chữ "3"', 'Số 3.0', 'Tùy Excel định dạng ô đó là số hay là chữ'], answer: 1, explain: 'CSV chỉ là file chữ. Mọi ô đọc ra đều là chuỗi.', wrong: ['Phải tự đổi bằng int(...).', null, 'Không có phép đổi tự động nào.', 'CSV không lưu định dạng của Excel.'], see: 'Đọc file CSV' },
      { q: 'Cho <code>d = {"mon": [{"ten": "áo"}, {"ten": "nón"}]}</code>. Lấy chữ “nón” bằng cách nào?', options: ['d["nón"]', 'd["mon"]["ten"][1]', 'd["mon"][1]["ten"]', 'd[1]["mon"]["ten"], đi từ vị trí rồi mới tới tên'], answer: 2, explain: 'Đi từng lớp: mở "mon" được danh sách, lấy vị trí 1 được từ điển, rồi mở "ten".', wrong: ['“nón” là giá trị, không phải khóa.', 'd["mon"] là danh sách, phải chọn vị trí trước rồi mới tới "ten".', null, 'Lớp ngoài cùng là từ điển, mở bằng tên khóa.'], see: 'JSON: hộp lồng trong hộp' },
      { q: 'Bước đầu tiên khi gặp một cục JSON lạ rất dài?', options: ['Đọc hết từ đầu tới cuối', 'Đoán tên khóa rồi thử dần', 'Đổi nó sang CSV rồi mở bằng Excel cho dễ nhìn', 'In kiểu và các khóa của lớp ngoài cùng'], answer: 3, explain: 'Hiểu lớp ngoài, rồi đi vào từng lớp. Mỗi lần chỉ nhìn một ít.', wrong: ['Rất lâu và dễ lạc.', 'Đoán mò thì phải thử nhiều lần.', 'JSON lồng nhiều lớp không đổi gọn sang bảng được.', null], see: 'JSON: hộp lồng trong hộp' }
    ]
  },
  't6-b5': {
    mistakes: [
      { wrong: 'Dán lỗi cho AI kèm câu “sửa đi”, rồi chép bản mới mà không đọc.', fix: 'Đưa đầu vào gây lỗi, kết quả nhận được và kết quả mong đợi. Nhận bản mới thì chạy lại <em>toàn bộ</em> phép thử cũ.' },
      { wrong: 'Viết <code>except: pass</code> cho hết báo lỗi.', fix: 'Lỗi vẫn còn, chỉ là bạn không thấy nữa. Bắt đúng loại lỗi và ghi lại cái gì bị bỏ qua.' },
      { wrong: 'Tin phép thử do chính AI viết kèm theo code.', fix: 'Nó thường thử đúng những ca nó đã nghĩ tới. Tự thêm ca rỗng, đúng mốc và ca bẩn.' }
    ],
    quiz: [
      { q: 'Phép thử nào có giá trị nhất cho hàm “đơn từ 500 nghìn được miễn phí giao”?', options: ['Thử với 500000', 'Thử với 900000', 'Thử với 100000', 'Thử với 900000 thêm một lần nữa cho chắc chắn'], answer: 0, explain: 'Ca đúng mốc phân biệt được > với >=, chỗ hay sai nhất.', wrong: [null, 'Cả bản đúng lẫn bản sai đều qua ca này.', 'Có ích nhưng không bắt được lỗi tại mốc.', 'Lặp lại ca cũ không cho biết điều gì mới.'], see: 'assert: phép thử một dòng' },
      { q: 'Chương trình 200 dòng cho kết quả sai. Cách tìm nhanh nhất?', options: ['Đọc lại cả 200 dòng nhiều lần', 'In giá trị ở giữa để biết lỗi nằm nửa nào', 'Viết lại từ đầu', 'Nhờ AI viết lại toàn bộ, bản mới chắc chắn không còn lỗi cũ'], answer: 1, explain: 'Mỗi lần chia đôi loại được một nửa. Bảy tám lần là tới dòng có lỗi.', wrong: ['Mắt rất dễ lướt qua đúng chỗ sai.', null, 'Tốn công và có thể mắc lại đúng lỗi đó.', 'Bản mới có thể có lỗi mới, và bạn vẫn chưa biết sai ở đâu.'], see: 'Tìm lỗi có phương pháp' },
      { q: 'Vì sao <code>except:</code> trống là nguy hiểm?', options: ['Làm chương trình chậm lại', 'Python không cho phép viết như vậy', 'Nó giấu cả những lỗi bạn không ngờ tới', 'Nó chỉ bắt được lỗi ValueError và bỏ qua mọi lỗi khác'], answer: 2, explain: 'Gõ sai tên biến cũng bị nuốt, và chương trình tiếp tục với dữ liệu sai.', wrong: ['Tốc độ không phải vấn đề.', 'Python cho phép, nên mới nguy hiểm.', null, 'Ngược lại, nó bắt tất cả.'], see: 'try/except: chỉ bắt lỗi bạn biết' },
      { q: 'AI đề nghị cài thư viện <code>fast-excel-ai-reader</code> mà bạn chưa nghe bao giờ. Làm gì?', options: ['Cài luôn, AI biết nhiều hơn mình', 'Cài trên máy đồng nghiệp trước', 'Hỏi lại AI xem thư viện đó có an toàn không', 'Tra trên pypi.org xem có thật và ai làm'], answer: 3, explain: 'AI có thể bịa tên thư viện, và kẻ xấu đăng ký đúng những cái tên hay bị bịa.', wrong: ['Cài một gói lạ là cho người lạ chạy code trên máy bạn.', 'Chuyển rủi ro sang người khác không làm nó biến mất.', 'Nó vừa đề nghị, hỏi lại thường được trấn an.', null], see: 'Nhờ AI viết code rồi nghiệm thu' },
      { q: 'Bộ phép thử của bạn vẫn qua hết sau khi bạn cố tình đổi <code>+</code> thành <code>-</code> trong hàm. Kết luận?', options: ['Bộ thử chưa canh được phần đó', 'Hàm vẫn đúng dù đổi dấu', 'Python chưa chạy lại code mới', 'Bộ thử tốt vì nó ổn định, không bị ảnh hưởng khi sửa code'], answer: 0, explain: 'Phép thử tồn tại để kêu lên khi code sai. Im lặng nghĩa là thiếu ca.', wrong: [null, 'Đổi cộng thành trừ thì gần như chắc chắn sai.', 'Có thể, nhưng hãy nghi bộ thử trước.', 'Ổn định trước code sai là khuyết điểm, không phải ưu điểm.'], see: 'assert: phép thử một dòng' },
      { q: 'Phần nào của yêu cầu giúp AI viết đúng hàm và giúp bạn kiểm tra nhiều nhất?', options: ['“Viết code sạch, chuyên nghiệp”', 'Một ví dụ đầu vào kèm kết quả đúng', '“Bạn là lập trình viên cấp cao”', '“Hãy suy nghĩ thật kỹ trước khi viết để không có lỗi nào”'], answer: 1, explain: 'Ví dụ có đáp án vừa làm rõ yêu cầu, vừa là phép thử đầu tiên.', wrong: ['Không nói gì về việc hàm phải làm.', null, 'Vai trò không thay được yêu cầu cụ thể.', 'Lời nhắc chung không làm rõ chỗ mơ hồ.'], see: 'Nhờ AI viết code rồi nghiệm thu' }
    ]
  }
};

export const practice = Object.fromEntries(Object.keys(more).map(id => [id, { ...more[id], exercises: ex[id] }]));

export const exam = [
  { lesson: 't6-b1', see: 'Số và phép tính', q: '<code>17 // 5</code> và <code>17 % 5</code> lần lượt là gì?', options: ['3.4 và 2', '3 và 2', '2 và 3', '3 và 0.4, vì phần dư là phần thập phân'], answer: 1, explain: '17 chia 5 được 3, dư 2.', wrong: ['3.4 là kết quả của 17 / 5.', null, 'Bị đảo: // là phần nguyên, % là phần dư.', 'Phần dư là số còn lại sau khi chia hết: 17 - 15 = 2.'] },
  { lesson: 't6-b1', see: 'Chữ và cách ghép chữ với số', q: 'Biểu thức nào cho ra số nguyên 90000 từ <code>s = "90.000 đ"</code>?', options: ['int(s)', 's.replace(".", "")', 'float(s.replace("đ", ""))', 'int(s.replace(".", "").replace("đ", ""))'], answer: 3, explain: 'Bỏ dấu chấm, bỏ chữ đ, rồi đổi. int tự bỏ qua khoảng trắng còn lại.', wrong: ['Còn dấu chấm và chữ đ nên báo ValueError.', 'Kết quả vẫn là chữ: "90000 đ".', 'Ra 90.0: dấu chấm bị hiểu là dấu thập phân.', null] },
  { lesson: 't6-b1', see: 'Đọc thông báo lỗi', q: 'Python báo SyntaxError ở dòng 8, nhưng dòng 8 trông hoàn toàn đúng. Nên xem ở đâu?', options: ['Cuối dòng 7, có thể thiếu dấu ngoặc đóng', 'Dòng cuối cùng của file', 'Phần cài đặt của Python', 'Xóa dòng 8 rồi gõ lại y như cũ cho chắc'], answer: 0, explain: 'Thiếu ngoặc ở dòng trên thì Python đọc tiếp và chỉ nhận ra vấn đề ở dòng dưới.', wrong: [null, 'Lỗi thường ở ngay gần chỗ được báo.', 'Cài đặt không gây ra SyntaxError ở một dòng cụ thể.', 'Dòng 8 vốn đúng thì gõ lại cũng không đổi gì.'] },
  { lesson: 't6-b2', see: 'Rẽ nhánh với if', q: 'Hàm này trả về gì với <code>x = 90</code>? <pre>def f(x):\n    if x >= 50:\n        return "B"\n    elif x >= 80:\n        return "A"\n    return "C"</pre>', options: ['"A"', '"C"', '"B"', '"A" và "B", vì 90 thỏa cả hai điều kiện'], answer: 2, explain: '90 >= 50 đúng trước nên dừng ở đó. Mốc lớn phải xét trước.', wrong: ['Nhánh này không bao giờ tới lượt vì nhánh trên đã nhận hết.', 'Chỉ khi cả hai điều kiện đều sai.', null, 'return đầu tiên kết thúc hàm.'] },
  { lesson: 't6-b2', see: 'return khác print', q: '<code>tong = tinh(3) + 1</code> báo lỗi “NoneType”. Hàm <code>tinh</code> nhiều khả năng bị gì?', options: ['Dùng print mà quên return', 'Nhận sai số tham số', 'Trả về một số âm', 'Có tên trùng với một hàm có sẵn của Python nên bị che mất'], answer: 0, explain: 'Hàm không return thì trả về None, và None không cộng với 1 được.', wrong: [null, 'Sai số tham số thì báo lỗi khác, ngay lúc gọi.', 'Số âm vẫn cộng bình thường.', 'Trùng tên gây lỗi khác, không ra None ở đây.'] },
  { lesson: 't6-b2', see: 'Lỗi hay nằm ngay tại mốc', q: 'Quy định: “tối đa 5 vé mỗi người”. Bộ giá trị nào thử tốt nhất?', options: ['1, 2, 3', '100, 200, 300', '3, 30, 300, để phủ nhiều cỡ số khác nhau', '4, 5, 6'], answer: 3, explain: 'Ngay dưới, đúng, và ngay trên mốc.', wrong: ['Cả ba đều nằm sâu trong vùng hợp lệ.', 'Cả ba đều nằm sâu ngoài vùng hợp lệ.', 'Không ca nào nằm sát mốc 5.', null] },
  { lesson: 't6-b3', see: 'Vòng lặp for', q: '<code>for i in range(0, 10, 4): print(i)</code> in ra gì?', options: ['0, 4, 8', '4, 8, 12', '0, 4, 8, 10', '0, 1, 2, 3, vì số cuối là số lần lặp'], answer: 0, explain: 'Bắt đầu từ 0, mỗi lần tăng 4, dừng trước 10.', wrong: [null, 'Bắt đầu từ 0, và 12 đã vượt quá 10.', '10 là điểm dừng, không được lấy.', 'Số thứ ba là bước nhảy, không phải số lần lặp.'] },
  { lesson: 't6-b3', see: 'Hai cái bẫy của vòng lặp', q: 'Hàm tính trung bình chạy tốt nửa năm rồi báo ZeroDivisionError. Chuyện gì đã xảy ra?', options: ['Dữ liệu có một số 0', 'Lần đầu gặp danh sách rỗng', 'Danh sách quá dài', 'Có số âm nên tổng bằng 0 và không chia được nữa'], answer: 1, explain: 'len(ds) bằng 0. Xét ca rỗng trước khi chia.', wrong: ['Số 0 nằm trong danh sách không làm mẫu số bằng 0.', null, 'Độ dài lớn không gây ra lỗi này.', 'Tổng bằng 0 nằm ở tử số, vẫn chia bình thường.'] },
  { lesson: 't6-b3', see: 'Ba khuôn mẫu dùng cả đời', q: 'Danh sách 100 phần tử đi qua khuôn “biến đổi” thì ra bao nhiêu phần tử?', options: ['1', 'Ít hơn 100', '100', 'Tùy vào có bao nhiêu phần tử đạt điều kiện'], answer: 2, explain: 'Biến đổi làm một việc với từng phần tử, số lượng giữ nguyên. Lệch là có lỗi.', wrong: ['Cộng dồn mới cho ra một giá trị.', 'Ít đi là khuôn lọc.', null, 'Đó là khuôn lọc.'] },
  { lesson: 't6-b4', see: 'Gom nhóm và đếm', q: 'Đếm số đơn theo trạng thái cho ra <code>{"Xong": 1, "Hủy": 1}</code> dù có 40 đơn. Lỗi ở đâu?', options: ['File chỉ có hai dòng', 'Viết dem[k] = 1 thay vì cộng dồn', 'Quên đóng file', 'Từ điển chỉ chứa được một giá trị cho mỗi khóa nên không đếm được'], answer: 1, explain: 'Mỗi lần gặp lại ghi đè bằng 1. Phải là dem.get(k, 0) + 1.', wrong: ['Đề bài nói có 40 đơn.', null, 'Quên đóng file không làm sai phép đếm.', 'Một giá trị là đủ, vì giá trị đó chính là số đếm.'] },
  { lesson: 't6-b4', see: 'Đọc file CSV', q: 'Tổng cột tiền ra <code>"45000032000"</code>. Vì sao?', options: ['Số quá lớn', 'Sai bảng mã tiếng Việt', 'File có dòng trống ở cuối', 'Đang nối chữ, chưa đổi sang số'], answer: 3, explain: '"450000" + "32000" là nối hai chuỗi. Dấu nháy trong kết quả là manh mối.', wrong: ['Python không giới hạn độ lớn số nguyên.', 'Sai bảng mã thì chữ có dấu bị hỏng, không phải số.', 'Dòng trống không nối các số lại.', null] },
  { lesson: 't6-b4', see: 'JSON: hộp lồng trong hộp', q: '<code>json.loads</code> làm gì?', options: ['Đổi chuỗi JSON thành từ điển hoặc danh sách', 'Đổi từ điển thành chuỗi JSON', 'Tải file JSON từ trên mạng về', 'Kiểm tra chuỗi JSON có đúng nội dung mình cần hay không'], answer: 0, explain: 'Chữ s trong loads là string: nạp từ chuỗi. Chiều ngược lại là json.dumps.', wrong: [null, 'Đó là json.dumps.', 'Nó không truy cập mạng.', 'Nó chỉ kiểm tra đúng cú pháp, không biết nội dung bạn cần.'] },
  { lesson: 't6-b5', see: 'Nhờ AI viết code rồi nghiệm thu', q: 'Vì sao nên viết phép thử trước khi xem code của AI?', options: ['Vì AI yêu cầu phải có', 'Để code ngắn hơn', 'Để không bị cách hiểu của AI dẫn dắt', 'Vì sau khi xem code thì không viết phép thử được nữa'], answer: 2, explain: 'Đọc code trước, bạn dễ thử đúng những gì code đã làm thay vì những gì bạn cần.', wrong: ['AI không bắt buộc.', 'Phép thử không ảnh hưởng tới độ dài code.', null, 'Vẫn viết được, nhưng dễ thiên theo code.'] },
  { lesson: 't6-b5', see: 'Tìm lỗi có phương pháp', q: 'File 5.000 dòng làm chương trình hỏng. Bước đầu tiên?', options: ['Thử với vài dòng nhỏ nhất vẫn gây lỗi', 'Bọc cả chương trình trong try/except', 'Chạy lại nhiều lần xem có tự hết không', 'Xóa bớt dữ liệu cho tới khi chương trình chạy được rồi dùng luôn'], answer: 0, explain: 'Đầu vào nhỏ cho bạn thấy đúng dòng dữ liệu gây chuyện.', wrong: [null, 'Che lỗi đi thì càng khó tìm.', 'Lỗi do dữ liệu thì lần nào cũng xảy ra.', 'Bạn vừa làm mất dữ liệu mà chưa biết vì sao hỏng.'] },
  { lesson: 't6-b5', see: 'try/except: chỉ bắt lỗi bạn biết', q: 'Đọc 1.000 ô số, có vài ô hỏng. Cách xử lý nào tốt nhất?', options: ['Dừng cả chương trình ở ô hỏng đầu tiên', 'Coi ô hỏng là 0 rồi cộng tiếp', 'Bọc except trống để bỏ qua mọi thứ và cho kết quả sạch', 'Bỏ qua ô hỏng, đếm và báo lại'], answer: 3, explain: 'Người đọc báo cáo cần biết con số thiếu bao nhiêu ô.', wrong: ['Một ô hỏng làm mất cả kết quả. Có lúc cần vậy, nhưng thường thì không.', 'Con số sai mà không ai biết.', 'Mọi lỗi khác cũng bị giấu theo.', null] },
  { lesson: 't6-b5', see: 'assert: phép thử một dòng', q: 'Hàm bỏ dấu phẩy khỏi chuỗi. Bộ ca nào đủ nhất?', options: ['"1,2"', '"1,2", "3,4", "5,6"', '"1,2", "12", "", ",,"', '"1,2", rồi "1,2" thêm hai lần nữa để chắc kết quả ổn định'], answer: 2, explain: 'Có dấu phẩy, không có, rỗng, và toàn dấu phẩy: bốn tình huống khác nhau.', wrong: ['Chỉ một tình huống.', 'Ba ca nhưng cùng một tình huống.', null, 'Lặp lại một ca không thêm thông tin.'] }
];

// ================================================================
const FILE = `ma,ngay,san_pham,so_luong,don_gia,trang_thai
D01,01/03,Áo thun,2,150.000,Xong
D02,01/03,áo thun ,1,150000,xong
D03,02/03,Nón,3,"0,09tr",Xong
D03,02/03,Nón,3,"0,09tr",Xong
D04,02/03,Áo khoác,1,450.000 đ,Đã hủy
D05,03/03,Vớ,abc,20.000,Xong
D06,03/03,Vớ,5,20.000,Xong
`;

export const project = {
  goal: 'Viết một chương trình đọc file đơn hàng lộn xộn, tự làm sạch, gộp theo sản phẩm và nói rõ đã bỏ qua dòng nào.',
  why: 'Đây là chương trình thật đầu tiên của bạn, và là nửa đầu của mọi dự án AI: dữ liệu vào phải sạch thì mô hình phía sau mới có nghĩa. Được dùng AI viết code, miễn là bạn nghiệm thu như ở [[t6-b5]].',
  steps: [
    { t: 'Đọc file mẫu bằng mắt', d: 'Liệt kê mọi chỗ bẩn. Đối chiếu với bảy kiểu ở [[t2-b7]].' },
    { t: 'Viết phép thử trước', d: 'Tự tính tay kết quả đúng của file mẫu. Đó là phép thử đầu tiên.' },
    { t: 'Viết từng hàm nhỏ', d: 'Một hàm đọc tiền, một hàm chuẩn hóa tên sản phẩm, một hàm đọc file, một hàm gộp. Thử riêng từng hàm.' },
    { t: 'Chấm với file ẩn', d: 'Ô chấm bên dưới chạy code của bạn trên file mẫu và ba file bạn chưa thấy.' },
    { t: 'Chạy với file thật của bạn', d: 'Xuất một bảng tính của bạn ra CSV, đổi tên cột cho khớp, dán vào và chạy thử. Ghi lại điều bất ngờ.' }
  ],
  blocks: [
    { type: 'h', text: 'Yêu cầu của chương trình' },
    { type: 'p', text: 'Hàm <code>bao_cao(ten_file)</code> trả về một từ điển gồm ba khóa:' },
    { type: 'list', items: [
      '<code>"doanh_thu"</code>: từ điển tên sản phẩm → tổng tiền (số lượng × đơn giá), là số nguyên.',
      '<code>"tong"</code>: tổng doanh thu của mọi sản phẩm.',
      '<code>"bo_qua"</code>: danh sách mã đơn của các dòng bị loại vì <strong>không đọc được</strong> số lượng hoặc đơn giá, theo thứ tự gặp.'
    ] },
    { type: 'list', ordered: true, items: [
      'Chỉ tính đơn có trạng thái “Xong”, không phân biệt hoa thường và khoảng trắng thừa. Đơn khác thì bỏ, không cần ghi vào <code>bo_qua</code>.',
      'Mỗi mã đơn tính một lần, lấy dòng gặp trước.',
      'Tên sản phẩm bỏ khoảng trắng thừa, không phân biệt hoa thường. Báo cáo dùng cách viết gặp đầu tiên trong số các dòng được tính.',
      'Đơn giá có thể viết <code>150000</code>, <code>150.000</code>, <code>450.000 đ</code>, <code>0,09tr</code>.',
      'File chỉ có dòng tiêu đề thì trả về doanh thu rỗng và tổng bằng 0.'
    ] }
  ],
  exercises: [
    {
      type: 'python', support: 3, lines: 24, files: { 'don.csv': FILE },
      title: 'Chương trình báo cáo',
      brief: '<p>Với <code>don.csv</code>, kết quả đúng là <code>{"doanh_thu": {"Áo thun": 450000, "Nón": 270000, "Vớ": 100000}, "tong": 820000, "bo_qua": ["D05"]}</code>.</p>',
      starter: String.raw`import csv

def bao_cao(ten_file):
    pass

print(bao_cao("don.csv"))
`,
      solution: String.raw`import csv

def doc_tien(s):
    s = s.replace("đ", "").strip()
    if s.endswith("tr"):
        return round(float(s[:-2].replace(",", ".")) * 1_000_000)
    return int(s.replace(".", ""))

def bao_cao(ten_file):
    doanh_thu, ten_goc, da_tinh, bo_qua = {}, {}, set(), []
    with open(ten_file, encoding="utf-8") as f:
        for d in csv.DictReader(f):
            if d["trang_thai"].strip().lower() != "xong":
                continue
            ma = d["ma"].strip()
            if ma in da_tinh:
                continue
            da_tinh.add(ma)
            try:
                tien = int(d["so_luong"]) * doc_tien(d["don_gia"])
            except ValueError:
                bo_qua.append(ma)
                continue
            ten = d["san_pham"].strip()
            ten = ten_goc.setdefault(ten.lower(), ten)
            doanh_thu[ten] = doanh_thu.get(ten, 0) + tien
    return {"doanh_thu": doanh_thu, "tong": sum(doanh_thu.values()), "bo_qua": bo_qua}

print(bao_cao("don.csv"))
`,
      tests: String.raw`
DAU = "ma,ngay,san_pham,so_luong,don_gia,trang_thai\n"
def chay(noi_dung, mong, vi=""):
    with open("an.csv", "w", encoding="utf-8") as f: f.write(DAU + noi_dung)
    k = lay("bao_cao")("an.csv")
    if not isinstance(k, dict) or set(k) != {"doanh_thu", "tong", "bo_qua"}: hong(f"Hàm phải trả về từ điển có đúng 3 khóa doanh_thu, tong, bo_qua. Đang trả về: {str(k)[:100]}")
    for o in ("doanh_thu", "tong", "bo_qua"):
        if k[o] != mong[o]: hong(f"{o} phải là {mong[o]}, bài của bạn ra {k[o]}. {vi} Dữ liệu ẩn: {noi_dung.strip()[:170]}")

@ca("File mẫu don.csv")
def _():
    thu(lay("bao_cao"), ("don.csv",), {"doanh_thu": {"Áo thun": 450000, "Nón": 270000, "Vớ": 100000}, "tong": 820000, "bo_qua": ["D05"]})
@ca("File ẩn 1: tên và trạng thái viết lộn xộn")
def _(): chay("A1,1,Bút,1,1.000, XONG \nA2,1, BÚT ,2,1000,xong\nA3,1,Vở,1,5.000 đ,đang giao\n", {"doanh_thu": {"Bút": 3000}, "tong": 3000, "bo_qua": []}, "Chuẩn hóa trạng thái và tên trước khi so.")
@ca("File ẩn 2: mã lặp và ô hỏng")
def _(): chay("B1,1,Bàn,1,\"1,5tr\",Xong\nB2,1,Ghế,,200.000,Xong\nB1,2,Bàn,1,1.500.000,Xong\nB3,1,Ghế,2,liên hệ,Xong\nB4,1,Ghế,1,200.000,Xong\n", {"doanh_thu": {"Bàn": 1500000, "Ghế": 200000}, "tong": 1700000, "bo_qua": ["B2", "B3"]})
@ca("Dòng hủy đứng trước dòng xong cùng mã")
def _(): chay("C1,1,Đèn,1,100.000,Đã hủy\nC1,2,Đèn,1,100.000,Xong\nC2,2,Đèn,abc,1,Đã hủy\n", {"doanh_thu": {"Đèn": 100000}, "tong": 100000, "bo_qua": []}, "Chỉ ghi nhớ mã của dòng thật sự được xét, và không báo dòng hủy vào bo_qua.")
@ca("File ẩn 3: chỉ có dòng tiêu đề")
def _(): chay("", {"doanh_thu": {}, "tong": 0, "bo_qua": []})
`,
      pass: ['Đúng trên file mẫu và mọi file ẩn.'],
      hints: ['Viết <code>doc_tien</code> riêng, dùng lại từ [[t6-b4]].', 'Thứ tự xét mỗi dòng: trạng thái, mã lặp, đọc số, rồi mới cộng.', 'Cần nhớ cách viết đầu tiên của mỗi sản phẩm: từ điển từ tên chữ thường sang tên gốc.'],
      after: '<p>Chương trình này nói được cả <em>kết quả</em> lẫn <em>những gì nó không chắc</em>. Rất nhiều phần mềm đắt tiền không làm được vế sau.</p>'
    }
  ],
  deliver: [
    { id: 'ban', label: 'Những chỗ bẩn bạn tìm thấy trong file mẫu', rows: 6, min: 30, help: 'Mỗi dòng một chỗ, kèm cách chương trình của bạn xử lý.' },
    { id: 'thu', label: 'Ba phép thử bạn tự viết, và mỗi phép thử canh điều gì', rows: 7, min: 40, help: 'Không tính các phép thử của trang này. Dán cả lệnh assert.' },
    { id: 'that', label: 'Chạy với file của bạn thì gặp chuyện gì', rows: 5, min: 30, help: 'Chỗ nào phải sửa thêm? Nếu dùng AI viết code, ghi một lỗi của AI mà bạn bắt được, hoặc nói rõ bạn đã kiểm tra bằng cách nào.' }
  ],
  rubric: [
    { t: 'Kết quả đúng', levels: ['Chỉ đúng trên file mẫu.', 'Đúng trên file mẫu và mọi file ẩn.', 'Đúng cả trên file thật của bạn, đã đối chiếu bằng bảng tính.'], fix: 'Lấy thông báo của file ẩn bị trượt, chép đúng dữ liệu đó thành phép thử của mình rồi sửa.' },
    { t: 'Chia thành hàm nhỏ', levels: ['Mọi thứ nằm trong một hàm dài.', 'Đọc tiền và đọc file là hai hàm riêng, thử riêng được.', 'Tên hàm nói rõ việc, người khác đọc hiểu không cần hỏi.'], fix: 'Tìm đoạn code trả lời được câu “đoạn này làm gì?” bằng một cụm động từ, rồi tách nó ra.' },
    { t: 'Phép thử có răng', levels: ['Phép thử chỉ gồm ca thường.', 'Ba phép thử canh ba điều khác nhau, có ít nhất một ca biên hoặc ca bẩn.', 'Đã thử cố tình làm hỏng code và phép thử có kêu.'], fix: 'Đổi một dấu >= thành > hoặc xóa một .strip(). Phép thử nào kêu? Không cái nào thì thêm.' },
    { t: 'Không giấu lỗi', levels: ['Dòng hỏng bị bỏ qua mà không ai biết.', 'Dòng hỏng được liệt kê, chỉ bắt đúng loại lỗi đã lường trước.', 'Báo cáo còn nói rõ lý do bỏ từng dòng.'], fix: 'Tìm mọi chữ except trong code. Cái nào không ghi loại lỗi thì sửa.' },
    { t: 'Giải thích được code', levels: ['Có dòng do AI viết mà bạn không hiểu.', 'Giải thích được từng dòng bằng lời.', 'Nói được một cách làm khác và vì sao không chọn.'], fix: 'Đọc to từng dòng. Dừng ở dòng không nói được, hỏi AI, rồi tự viết lại dòng đó.' }
  ]
};
