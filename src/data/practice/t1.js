// Chương 1: lỗi hay gặp, bài tập, câu hỏi kiểm tra, đề thi và dự án.
import { parseNumber, parseRows } from '../../lib/grade.js';

const LUAT = 0, HOC = 1;

export const practice = {
  // ================================================================
  't1-b1': {
    mistakes: [
      { wrong: 'Thấy chữ “AI” hoặc “thông minh” trên hộp là tin máy biết học.', fix: 'Hỏi quy tắc từ đâu ra. Nồi cơm có 12 chế độ nấu là 12 bộ luật cài sẵn, thêm bao nhiêu chế độ cũng không thành học.' },
      { wrong: 'Cho rằng AI thì phải học liên tục trong lúc dùng.', fix: 'Phần lớn sản phẩm học một lần trước khi bán rồi chỉ dùng. Mở khóa bằng khuôn mặt vẫn là AI dù hôm nay nó không học thêm gì.' },
      { wrong: 'Thấy chatbot nói năng tử tế thì kết luận nó hiểu và quan tâm đến mình.', fix: 'Câu nói hay chỉ chứng minh nó tạo được câu nói hay. Hãy đánh giá bằng việc nó làm đúng bao nhiêu, sai ở đâu.' }
    ],
    exercises: [
      {
        type: 'cases', support: 1, need: 7,
        title: 'Luật viết sẵn hay học từ dữ liệu?',
        brief: 'Với mỗi hệ thống, tự hỏi: quy tắc của nó do người viết ra, hay rút ra từ rất nhiều ví dụ?',
        demo: '<p><strong>Ví dụ:</strong> “Máy bơm tự bật khi mực nước xuống dưới 20 cm.” Số 20 do người đặt, máy chỉ so sánh. Đó là luật viết sẵn, dù nó tự chạy cả ngày.</p>',
        options: ['Luật viết sẵn', 'Học từ dữ liệu'],
        items: [
          { t: 'Bàn phím điện thoại đoán từ tiếp theo, dùng càng lâu càng giống cách bạn viết.', a: HOC, why: 'Nó rút ra thói quen từ những gì bạn đã gõ. Không ai ngồi viết luật cho riêng bạn.', wrong: { [LUAT]: 'Nếu là luật viết sẵn thì mọi người đều nhận cùng một gợi ý. Ở đây gợi ý thay đổi theo từng người.' } },
          { t: 'Bảng tính tự tính thưởng 5% khi doanh số vượt 100 triệu.', a: LUAT, why: 'Cả hai con số 5% và 100 triệu do người đặt. Cùng đầu vào thì luôn ra cùng kết quả.', wrong: { [HOC]: 'Bảng tính không xem ví dụ nào cả. Nó chỉ áp dụng công thức có sẵn.' } },
          { t: 'Ngân hàng tạm giữ một giao dịch vì “khác thói quen chi tiêu” của bạn, không theo một mức tiền cố định nào.', a: HOC, why: '“Thói quen” được rút ra từ lịch sử giao dịch. Không ai viết sẵn thói quen của từng khách.', wrong: { [LUAT]: 'Luật sẽ có dạng “trên 50 triệu thì giữ”. Ở đây không có mức cố định, hệ thống so với lịch sử của chính bạn.' } },
          { t: 'Tổng đài “thông minh”: bấm 1 gặp kinh doanh, bấm 2 gặp kỹ thuật.', a: LUAT, why: 'Chữ “thông minh” là quảng cáo. Mỗi phím dẫn tới đúng một nhánh đã cài.', wrong: { [HOC]: 'Đừng để cái tên đánh lừa. Hãy hỏi nó học từ ví dụ nào: không có ví dụ nào cả.' } },
          { t: 'Camera siêu thị đếm người, đôi khi đếm nhầm hình người trên tấm áp phích.', a: HOC, why: 'Nó đã học hình dáng người từ rất nhiều ảnh trước khi lắp. Cú nhầm với áp phích là dấu vết của việc học.', wrong: { [LUAT]: 'Rất khó viết luật “thế nào là hình người” cho mọi góc chụp, mọi quần áo. Và luật thì không nhầm kiểu này.' } },
          { t: 'Ứng dụng điện lực nhắn tin khi nhà bạn dùng quá 500 kWh.', a: LUAT, why: 'Chỉ là phép so sánh với một con số đặt trước.', wrong: { [HOC]: 'Tự động nhắn tin không có nghĩa là học. Không có gì được rút ra từ dữ liệu ở đây.' } },
          { t: 'Bản đồ báo “18 phút nữa tới”, dựa trên tốc độ xe chạy trên đoạn đường đó vào giờ này nhiều tháng qua.', a: HOC, why: 'Con số được ước lượng từ dữ liệu cũ, nên có lúc sai vài phút.', wrong: { [LUAT]: 'Nếu là luật thì nó chỉ lấy quãng đường chia cho tốc độ cho phép, và sẽ sai bét vào giờ tan tầm.' } },
          { t: 'Điều hòa có 6 chế độ “AI”: mỗi chế độ là một mức nhiệt và mức gió cài sẵn.', a: LUAT, why: 'Sáu chế độ cài sẵn là sáu bộ luật. Thêm chế độ không làm máy biết học.', wrong: { [HOC]: 'Hỏi câu thứ ba: thêm dữ liệu thì có tốt lên không? Không, phải đợi hãng thêm chế độ mới.' } }
        ],
        pass: ['Đúng ít nhất 7 trên 8 hệ thống.'],
        hints: ['Đừng nhìn tên gọi. Tìm xem có con số hay nhánh nào do người đặt sẵn không.', 'Dấu hiệu của việc học: kết quả là một phỏng đoán, có lúc sai, và khác nhau theo người hoặc theo dữ liệu.'],
        after: '<p>Hệ thống tự chạy chưa chắc đã là AI, và hệ thống không học thêm khi đang dùng vẫn có thể là AI. Câu hỏi quyết định là <strong>quy tắc từ đâu ra</strong>.</p>'
      },
      {
        type: 'cases', support: 2, need: 7,
        title: 'Hỏi người bán cho đúng câu',
        brief: 'Công ty bạn được chào bán “máy chấm công AI”. Bạn có vài phút để hỏi. Câu nào giúp bạn biết đây là AI thật hay chỉ là nhãn dán?',
        options: ['Giúp phân biệt', 'Không giúp'],
        items: [
          { t: 'Máy học nhận mặt từ dữ liệu nào, của bao nhiêu người?', a: 0, why: 'Hệ thống có học thì phải nói được nó học từ đâu. Trả lời ấp úng là dấu hiệu xấu.' },
          { t: 'Máy có kết nối wifi và ứng dụng điện thoại không?', a: 1, why: 'Kết nối là tính năng tiện dụng, không cho biết máy có học hay không.', wrong: { 0: 'Cái quạt bật bằng điện thoại vẫn là cái quạt. Kết nối không liên quan đến việc học.' } },
          { t: 'Thử trên bao nhiêu nhân viên, nhận nhầm bao nhiêu phần trăm?', a: 0, why: 'Hệ thống học luôn có tỷ lệ sai. Người bán nghiêm túc đưa được con số và cách đo.' },
          { t: 'Màn hình bao nhiêu inch, chip mấy nhân?', a: 1, why: 'Máy mạnh vẫn có thể chỉ chạy luật cài sẵn.', wrong: { 0: 'Phần cứng mạnh giúp chạy nhanh, không tạo ra khả năng học.' } },
          { t: 'Nhân viên đổi kiểu tóc, đeo kính hoặc đeo khẩu trang thì sao?', a: 0, why: 'Câu này kiểm tra khả năng xử lý tình huống khác với lúc đăng ký, đúng chỗ mà học từ dữ liệu khác với luật cứng.' },
          { t: 'Có mấy chế độ âm báo?', a: 1, why: 'Nhiều chế độ sẵn nghĩa là nhiều luật sẵn.', wrong: { 0: 'Số chế độ do người cài. Nó không nói gì về việc học.' } },
          { t: 'Nếu máy hay nhầm hai anh em sinh đôi, bên anh khắc phục bằng cách nào?', a: 0, why: 'Câu trả lời lộ ra bản chất: cho học thêm dữ liệu, hay phải đợi hãng sửa phần mềm.' },
          { t: 'Đã có bao nhiêu công ty mua?', a: 1, why: 'Bán chạy không chứng minh là AI. Câu này hữu ích để đánh giá uy tín, nhưng không trả lời điều bạn đang hỏi.', wrong: { 0: 'Nhiều người mua cũng có thể là nhiều người cùng tin vào cái nhãn.' } }
        ],
        pass: ['Đúng ít nhất 7 trên 8 câu hỏi.'],
        hints: ['Mỗi câu hỏi tốt chạm vào một trong ba ý: quy tắc từ đâu ra, sai bao nhiêu, thêm dữ liệu có tốt lên không.'],
        after: '<p>Ba câu nên hỏi trong mọi buổi chào hàng AI: <strong>học từ dữ liệu nào, sai bao nhiêu và đo ra sao, gặp trường hợp lạ thì làm gì</strong>.</p>'
      }
    ],
    quiz: [
      {
        q: 'Một robot hút bụi tự lách quanh chân bàn ghế, nhưng sau một năm vẫn chạy y hệt ngày đầu. Mô tả nào đúng nhất?',
        options: ['Có tự chủ, gần như không thích nghi', 'Có tính thích nghi, không có tính tự chủ', 'Có đủ cả hai ở mức cao', 'Không có đặc điểm nào của AI'],
        answer: 0,
        explain: 'Nó tự xoay xở trong căn phòng phức tạp mà không cần chỉ từng bước (tự chủ), nhưng không tốt lên theo kinh nghiệm (không thích nghi). Không phải hệ thống nào cũng có đủ cả hai.',
        wrong: [null, 'Thích nghi là tốt lên nhờ kinh nghiệm. Sau một năm nó vẫn chạy y như cũ.', 'Một trong hai đặc điểm bị đề bài phủ nhận: sau một năm nó không thay đổi gì.', 'Tự lách quanh chân bàn ghế mà không ai chỉ từng bước đã là một đặc điểm rồi.'],
        see: 'Hai đặc điểm cốt lõi: tự chủ và thích nghi'
      },
      {
        q: 'Cái nào dưới đây ít có khả năng được coi là AI nhất?',
        options: ['Bộ lọc thư rác học từ những lần bạn bấm “Báo cáo spam”', 'Điện thoại nhận ra khuôn mặt bạn trong phòng tối', 'Phần mềm kho tự tô đỏ khi tồn kho dưới 10 cái', 'Công cụ dịch một đoạn văn sang tiếng Việt'],
        answer: 2,
        explain: 'Tô đỏ khi dưới 10 là một phép so sánh với con số do người đặt. Ba cái còn lại đều dựa trên mô hình học từ rất nhiều dữ liệu.',
        wrong: ['Bộ lọc này đổi theo thư mà người dùng báo cáo, tức là có học.', 'Nhận ra một khuôn mặt trong mọi điều kiện ánh sáng không thể viết thành vài dòng luật. Nó học từ ảnh.', null, 'Dịch cả đoạn văn trôi chảy dựa trên mô hình học từ rất nhiều cặp câu.'],
        see: 'Cái gì KHÔNG phải là AI?'
      },
      {
        q: 'Hai mươi năm trước, máy đọc được chữ viết tay được gọi là AI. Bây giờ nhiều người chỉ gọi là “chức năng quét”. Hiện tượng này là gì?',
        options: ['Dán nhãn AI để quảng cáo (AI washing)', 'Hiệu ứng AI: ranh giới của AI dịch chuyển', 'Bong bóng lọc', 'Bằng chứng rằng thật ra nó chưa bao giờ là AI'],
        answer: 1,
        explain: 'Ranh giới của AI luôn dịch chuyển: khi một việc từng “thông minh” trở nên quen thuộc, người ta coi nó là phần mềm bình thường.',
        wrong: ['Ngược lại: AI washing là gọi thứ bình thường thành AI, còn ở đây thứ dùng AI lại bị gọi là bình thường.', null, 'Bong bóng lọc nói về nội dung gợi ý một chiều, không liên quan đến cách gọi tên.', 'Cách gọi thay đổi, kỹ thuật bên trong thì không. Nó vẫn học từ rất nhiều mẫu chữ.'],
        see: 'Vì sao định nghĩa AI lại khó đến vậy?'
      },
      {
        q: 'Người bán nói: “Máy lọc nước này dùng AI nên không bao giờ sai.” Bạn nên hỏi lại câu nào?',
        options: ['Máy dùng chip đời nào?', 'Có điều khiển qua điện thoại được không?', 'Học từ dữ liệu nào, sai bao nhiêu?', 'Đã bán được bao nhiêu máy?'],
        answer: 2,
        explain: 'Hệ thống học từ dữ liệu luôn có tỷ lệ sai. “Không bao giờ sai” nghĩa là hoặc nó chỉ chạy luật cài sẵn, hoặc người bán chưa đo.',
        wrong: ['Chip mạnh không cho biết máy có học hay không.', 'Điều khiển từ xa là tiện ích, máy bơm chạy luật cũng làm được.', null, 'Bán chạy không trả lời được câu “có học không, sai bao nhiêu”.'],
        see: 'Ba câu hỏi để tự phân loại'
      },
      {
        q: 'Camera ở cổng phân biệt được người với xe. Từ ngày lắp, nó không học thêm gì. Nó có phải AI không?',
        options: ['Không, vì AI phải học liên tục trong lúc dùng', 'Có, vì nó đã học từ ảnh trước khi xuất xưởng', 'Có, vì mọi camera đều là AI', 'Không, vì nó không trò chuyện được'],
        answer: 1,
        explain: 'Việc học có thể đã xong trước khi bán. Quy tắc phân biệt người với xe vẫn được rút ra từ dữ liệu, không do ai viết tay.',
        wrong: ['Rất nhiều sản phẩm AI học một lần rồi chỉ dùng. Học liên tục không phải điều kiện bắt buộc.', null, 'Camera chỉ quay khi có chuyển động thì chạy theo luật. Không phải camera nào cũng là AI.', 'Trò chuyện chỉ là một ứng dụng của AI, không phải điều kiện.'],
        see: 'Ba câu hỏi để tự phân loại'
      },
      {
        q: 'Chatbot an ủi bạn rất khéo sau một ngày tệ. Theo lập luận “căn phòng tiếng Trung”, kết luận nào hợp lý?',
        options: ['Nó có cảm xúc, vì người thật cũng chỉ thể hiện qua lời nói', 'Nó vượt qua phép thử Turing nên có ý thức', 'Lời của nó chắc chắn vô ích với bạn', 'Trả lời khéo chưa chứng minh rằng nó hiểu hay có cảm xúc'],
        answer: 3,
        explain: 'Người trong căn phòng trả lời trôi chảy chỉ nhờ làm theo quy tắc. Hành xử như thể hiểu chưa chắc là hiểu. Lời đó vẫn có thể giúp bạn, nhưng đừng coi nó là bằng chứng của cảm xúc.',
        wrong: ['Đây đúng là điều Searle phản bác: chỉ nhìn lời nói thì chưa đủ để kết luận.', 'Phép thử Turing chỉ đo hành vi bên ngoài, không đo ý thức.', 'Lập luận này không bàn chuyện hữu ích hay không, mà bàn chuyện có hiểu hay không.', null],
        see: 'Máy có thật sự "nghĩ" không? Hai thí nghiệm tư duy nổi tiếng'
      }
    ]
  },

  // ================================================================
  't1-b5': {
    mistakes: [
      { wrong: 'Hỏi “AI này có giỏi không?” trước khi hỏi “nó sai thì mất gì?”.', fix: 'Cùng độ chính xác 95%, gợi ý phim thì thoải mái, đọc liều thuốc thì không chấp nhận được. Cái giá khi sai quyết định cách dùng.' },
      { wrong: 'Có người duyệt là yên tâm.', fix: 'Người duyệt 200 mục mỗi ngày sẽ bấm “đồng ý” theo quán tính. Giảm số mục phải duyệt, và bắt người duyệt đối chiếu một con số cụ thể.' },
      { wrong: 'Tin cuộc gọi video vì “nhìn thấy mặt rõ ràng”.', fix: 'Khuôn mặt và giọng nói đều làm giả được. Tắt máy, gọi lại bằng số đã lưu trong danh bạ của bạn.' }
    ],
    exercises: [
      {
        type: 'cases', support: 1, need: 5,
        title: 'Đầu vào, đầu ra, dữ liệu để học',
        brief: 'Đọc từng ứng dụng và chọn câu trả lời đúng. Mỗi ý hỏi một phần khác nhau của khung “từ A sang B”.',
        demo: '<p><strong>Ví dụ:</strong> lọc thư rác. <em>Đầu vào</em>: nội dung, người gửi, đường link. <em>Đầu ra</em>: spam hay không. <em>Học từ</em>: thư cũ đã được người dùng đánh dấu.</p>',
        items: [
          { t: 'Ứng dụng ngân hàng quét mặt bạn khi chuyển 15 triệu. <strong>Đầu ra</strong> của mô hình là gì?', options: ['Ảnh khuôn mặt bạn', 'Khuôn mặt này có khớp chủ tài khoản không', 'Số tiền được chuyển'], a: 1, why: 'Mô hình chỉ trả lời khớp hay không khớp. Việc cho chuyển tiền là một luật chạy sau đó.', wrong: { 0: 'Ảnh khuôn mặt là thứ đưa vào, không phải thứ trả ra.', 2: 'Số tiền do bạn nhập. Mô hình nhận mặt không biết gì về tiền.' } },
          { t: 'Sàn thương mại gợi ý “Có thể bạn cũng thích”. Nó <strong>học từ</strong> dữ liệu nào là chính?', options: ['Mô tả sản phẩm do người bán viết', 'Bảng giá của thị trường', 'Hành vi xem, tìm, mua của rất nhiều người'], a: 2, why: 'Nó tìm những người có hành vi giống bạn và xem họ đã mua gì.', wrong: { 0: 'Mô tả cho biết món hàng là gì, không cho biết ai thích nó.', 1: 'Giá không nói lên bạn có thích món đó hay không.' } },
          { t: 'Ứng dụng gọi xe báo “tài xế tới sau 6 phút”. <strong>Đầu vào</strong> là gì?', options: ['Vị trí tài xế, điểm đón, giờ trong ngày, tình hình đường', 'Con số 6 phút', 'Điểm đánh giá sao của tài xế'], a: 0, why: 'Đó là những gì cần biết để ước lượng thời gian. Con số phút là đầu ra.', wrong: { 1: 'Số phút là kết quả trả ra.', 2: 'Tài xế 5 sao hay 4 sao thì đường kẹt vẫn kẹt.' } },
          { t: 'Shop muốn AI đoán đơn nào sẽ bị hoàn. Cần dữ liệu nào để <strong>học</strong>?', options: ['Đơn mới nhận sáng nay', 'Đơn cũ, mỗi đơn ghi rõ có bị hoàn hay không', 'Ý kiến của nhân viên kho'], a: 1, why: 'Phải có đáp án của quá khứ thì máy mới rút ra được quy luật.', wrong: { 0: 'Đơn sáng nay chưa ai biết có bị hoàn không, nên không có đáp án để học. Đây là chỗ để <em>dùng</em> mô hình.', 2: 'Ý kiến có thể giúp chọn cột dữ liệu, nhưng không thay được kết quả thật của từng đơn.' } },
          { t: 'Ứng dụng chấm phát âm tiếng Anh. <strong>Đầu ra</strong> là gì?', options: ['Điểm và những âm bạn đọc chưa chuẩn', 'Đoạn ghi âm của bạn', 'Từ điển phát âm'], a: 0, why: 'Bạn nói vào, nó trả ra đánh giá.', wrong: { 1: 'Đoạn ghi âm là thứ bạn đưa vào.', 2: 'Từ điển là tài liệu tham khảo, không phải kết quả tính cho bạn.' } },
          { t: 'Camera bãi xe chỉ được <strong>học từ</strong> ảnh chụp ban ngày. Ban đêm thì sao?', options: ['Vẫn đọc tốt, vì biển số không đổi', 'Tự học thêm nên đêm sau sẽ tốt', 'Dễ đọc sai, vì ảnh đêm khác những gì nó đã học'], a: 2, why: 'AI chỉ giỏi trên những gì giống dữ liệu nó đã học. Muốn chạy ban đêm thì phải có ảnh ban đêm.', wrong: { 0: 'Biển số không đổi nhưng <em>ảnh</em> biển số đổi rất nhiều: tối, lóa đèn, nhiễu.', 1: 'Đa số sản phẩm không tự học khi đang dùng. Phải có người thu ảnh đêm và cho học lại.' } }
        ],
        pass: ['Đúng ít nhất 5 trên 6 ý.'],
        hints: ['Đầu vào là thứ có trước khi máy tính toán. Đầu ra là thứ có sau.', 'Dữ liệu để học luôn thuộc về quá khứ và có kèm kết quả thật.'],
        after: '<p>Ba câu <strong>đầu vào, đầu ra, học từ đâu</strong> dùng được cho mọi ứng dụng AI, kể cả thứ bạn chưa từng thấy.</p>'
      },
      {
        type: 'cases', support: 2, need: 8,
        title: 'Chọn mức kiểm soát cho mười việc',
        brief: 'Bạn phụ trách đưa AI vào một công ty bán lẻ 30 người. Với mỗi việc, chọn mức kiểm soát hợp lý nhất. Hỏi ba ý: sai thì mất gì, sửa lại được không, có ai phát hiện kịp không.',
        options: ['AI tự làm', 'Xem lại một phần', 'Duyệt từng việc', 'Không giao cho AI'],
        items: [
          { t: 'Gợi ý bài hát phát ở quầy.', a: 0, why: 'Sai thì khó chịu vài phút, bấm chuyển bài là xong.', wrong: { 1: 'Bỏ công xem lại danh sách nhạc thì tốn hơn cái hại của nó.', 2: 'Duyệt từng bài hát thì thà tự chọn còn nhanh hơn.', 3: 'Không có rủi ro nào đáng để từ chối ở đây.' } },
          { t: 'Gắn nhãn 3.000 tin nhắn khách mỗi tháng vào 6 nhóm để chuyển đúng bộ phận. Gắn nhầm thì bộ phận kia chuyển lại.', a: 1, why: 'Lỗi lẻ thì nhỏ và sửa được, nhưng nếu nhầm có hệ thống (mọi tin về bảo hành bị xếp vào khuyến mãi) thì phải có người bắt được. Xem ngẫu nhiên vài chục tin mỗi tuần là đủ.', wrong: { 0: 'Không ai nhìn thì lỗi lặp lại hàng loạt có thể kéo dài cả tháng.', 2: 'Duyệt cả 3.000 tin thì mất hết lợi ích.', 3: 'Lỗi ở đây nhẹ và sửa được, không cần từ chối.' } },
          { t: 'Soạn báo giá gửi khách, giá lấy từ bảng giá công ty.', a: 2, why: 'Gửi nhầm giá là mất tiền hoặc mất uy tín, nhưng người bán hàng đối chiếu với bảng giá chỉ mất một phút.', wrong: { 0: 'Báo giá đã gửi đi thì khó rút lại.', 1: 'Chỉ xem một phần thì báo giá sai vẫn lọt đến tay khách.', 3: 'Có người đủ hiểu để bắt lỗi trước khi gửi, nên vẫn dùng AI soạn được.' } },
          { t: 'Chọn liều thuốc cho nhân viên bị sốt ở phòng y tế, rồi cho uống luôn.', a: 3, why: 'Sai có thể hại sức khỏe, uống rồi không lấy lại được, và không có người có chuyên môn ở giữa.', wrong: { 0: 'Hậu quả nặng và không đảo ngược được.', 1: 'Xem lại sau khi đã uống thì muộn rồi.', 2: 'Duyệt chỉ có nghĩa khi người duyệt là bác sĩ, dược sĩ. Đề bài không có ai như vậy.' } },
          { t: 'Viết mô tả cho 500 món hàng giá dưới 50 nghìn trên gian hàng.', a: 1, why: 'Từng lỗi thì nhỏ, sửa lại được. Đọc kỹ khoảng 30 mô tả để tìm lỗi lặp lại, ví dụ luôn ghi nhầm chất liệu, rồi sửa hướng dẫn cho AI.', wrong: { 0: 'Mô tả sai chất liệu hàng loạt sẽ kéo theo hoàn hàng hàng loạt.', 2: 'Đọc kỹ từng mô tả trong 500 món rẻ thì tốn công hơn tự viết.', 3: 'Rủi ro nhỏ, hoàn toàn nên thử.' } },
          { t: 'Quyết định ai bị cho nghỉ việc trong đợt cắt giảm, dựa trên điểm AI chấm.', a: 3, why: 'Ảnh hưởng nặng đến đời sống một người, dễ mang thiên lệch từ dữ liệu cũ, và cần một con người chịu trách nhiệm giải thích quyết định.', wrong: { 0: 'Không ai chịu trách nhiệm cho một quyết định như vậy.', 1: 'Người không được xem lại sẽ mất việc vì một con số.', 2: 'Khi đã có điểm máy chấm, người duyệt thường chỉ gật theo. Với quyết định cỡ này, hãy để người đánh giá từ đầu.' } },
          { t: 'Trả lời một khách lớn đang dọa hủy hợp đồng.', a: 2, why: 'AI viết nháp giúp bạn đủ ý và bình tĩnh hơn, nhưng một câu lỡ lời có thể mất khách, nên bạn phải đọc và sửa.', wrong: { 0: 'Một lời hứa sai do AI viết ra vẫn là lời hứa của công ty.', 1: 'Chỉ có một lá thư này, và nó rất quan trọng.', 3: 'Dùng để viết nháp thì có ích, miễn là bạn đọc và sửa trước khi gửi.' } },
          { t: 'Lập lệnh chuyển tiền cho nhà cung cấp từ hóa đơn nhận qua email.', a: 2, why: 'AI đọc hóa đơn và điền sẵn lệnh, người đối chiếu số tài khoản với hợp đồng rồi mới bấm chuyển. Email giả mạo hóa đơn là kiểu lừa rất phổ biến.', wrong: { 0: 'Tiền đi rồi rất khó lấy lại, và kẻ gian chỉ cần gửi một email.', 1: 'Lệnh không được xem lại chính là lệnh bị lừa.', 3: 'Điền sẵn lệnh thì tiết kiệm công gõ, rủi ro nằm ở bước duyệt mà bạn vẫn giữ.' } },
          { t: 'Lọc thư rác trong hộp thư chung. Thư bị lọc vẫn nằm trong mục Spam 30 ngày.', a: 0, why: 'Lọc nhầm thì mở mục Spam lấy lại được. Đây là việc AI đã tự làm nhiều năm nay.', wrong: { 1: 'Cũng không sai hẳn, nhưng thư vẫn còn đó 30 ngày nên cái giá khi nhầm rất nhỏ.', 2: 'Duyệt từng thư rác thì bộ lọc thành vô nghĩa.', 3: 'Không dùng bộ lọc thì hộp thư tràn thư rác.' } },
          { t: 'Tóm tắt 200 đánh giá của khách thành báo cáo nội bộ hằng tháng.', a: 1, why: 'Sai một ý nhỏ thì không chết ai, nhưng nên mở vài đánh giá gốc để chắc rằng ý lớn trong báo cáo có thật.', wrong: { 0: 'Nếu AI bịa ra một xu hướng, cả tháng sau công ty sửa sai chỗ.', 2: 'Đối chiếu cả 200 đánh giá thì bạn đã tự làm xong báo cáo.', 3: 'Đây là việc AI làm khá tốt và rủi ro thấp.' } }
        ],
        pass: ['Đúng ít nhất 8 trên 10 việc.'],
        hints: ['Loại hai đầu trước: việc nào sai thì chỉ phiền một chút, việc nào sai thì không cứu được?', 'Giữa “xem lại một phần” và “duyệt từng việc”: nhìn số lượng và giá trị của từng cái. Ba nghìn thứ rẻ khác một thứ đắt.', 'Muốn chọn “duyệt từng việc” thì phải trả lời được: ai duyệt, và họ đối chiếu với cái gì?'],
        after: '<p>Cùng là AI viết chữ, nhưng mô tả 500 món rẻ và thư gửi một khách lớn cần hai mức kiểm soát khác nhau. <strong>Mức kiểm soát đi theo cái giá khi sai, không đi theo loại AI.</strong></p>'
      }
    ],
    quiz: [
      {
        q: 'Shop của bạn muốn AI đoán khách nào sắp ngừng mua. Đầu ra của hệ thống là gì?',
        options: ['Lịch sử mua hàng 12 tháng qua', 'Khả năng ngừng mua của từng khách', 'Mã giảm giá để giữ khách', 'Danh sách khách kèm số điện thoại, địa chỉ'],
        answer: 1,
        explain: 'Đầu ra là điều bạn chưa biết và muốn máy ước lượng. Lịch sử mua là đầu vào, còn mã giảm giá là việc bạn quyết định làm sau đó.',
        wrong: ['Lịch sử là thứ bạn đã có, đưa vào để máy tính.', null, 'Tặng mã giảm giá là hành động sau khi có kết quả, và hành động đó do bạn chọn.', 'Bạn đã có danh sách này rồi, không cần AI trả ra.'],
        see: 'Bên trong vài ứng dụng quen thuộc'
      },
      {
        q: 'Để học cách đoán khách sắp ngừng mua, dữ liệu nào cần nhất?',
        options: ['Khách mới đăng ký tuần này', 'Số điện thoại và địa chỉ của khách', 'Khách cũ, kèm việc họ mua tiếp hay đã ngừng', 'Cảm nhận của nhân viên bán hàng về từng khách'],
        answer: 2,
        explain: 'Máy rút ra quy luật từ những trường hợp đã biết kết cục. Không có kết cục thì không có gì để học.',
        wrong: ['Khách mới chưa có kết cục, chưa ai biết họ có ngừng hay không.', 'Thông tin liên lạc hầu như không nói lên ai sẽ rời đi, lại là dữ liệu cá nhân cần giữ kín.', null, 'Cảm nhận khác nhau tùy người và không phải kết cục thật.'],
        see: 'Bên trong vài ứng dụng quen thuộc'
      },
      {
        q: 'Bạn đã mua nồi chiên ở cửa hàng gần nhà mà quảng cáo nồi chiên vẫn theo bạn cả tuần. Lý do hợp lý nhất?',
        options: ['Hệ thống không có dữ liệu nào về việc bạn đã mua', 'Điện thoại nghe lén rồi cố tình làm phiền', 'Hệ thống chạy theo luật cố định nên không đổi được', 'Mô hình bị lỗi và sẽ sớm được sửa'],
        answer: 0,
        explain: 'AI chỉ biết những gì dữ liệu cho nó biết. Nó thấy bạn từng tìm nồi chiên, và không thấy lần mua ngoài cửa hàng.',
        wrong: [null, 'Không cần nghe lén: chỉ riêng việc bạn tìm kiếm món đó đã đủ để nó gợi ý.', 'Gợi ý quảng cáo học từ hành vi, không phải luật cố định.', 'Nó chạy đúng như thiết kế, chỉ là thiếu thông tin.'],
        see: 'Bên trong vài ứng dụng quen thuộc'
      },
      {
        q: 'Sếp gọi video, hình hơi nhòe, giục chuyển 80 triệu cho đối tác trong 10 phút. Bạn làm gì trước?',
        options: ['Nhìn kỹ mặt và giọng, nếu giống sếp thì chuyển', 'Hỏi tên công ty để thử', 'Chuyển trước một nửa cho đỡ rủi ro', 'Tắt máy, gọi lại số của sếp trong danh bạ'],
        answer: 3,
        explain: 'Xác minh qua một kênh khác do bạn chủ động gọi là cách kẻ gian khó chen vào nhất. Hình nhòe và thúc ép thời gian là hai dấu hiệu điển hình.',
        wrong: ['Khuôn mặt và giọng nói đều làm giả được, nhìn kỹ không đủ.', 'Tên công ty tra trên mạng là ra. Phải hỏi điều chỉ hai người biết, và tốt hơn là gọi lại.', 'Một nửa của 80 triệu vẫn là tiền mất thật.', null],
        see: 'Mặt trái cần tỉnh táo'
      },
      {
        q: 'AI gắn nhãn 5.000 phản hồi mỗi tháng để làm báo cáo. Cách kiểm soát nào hợp lý?',
        options: ['Đọc lại cả 5.000 phản hồi trước khi làm báo cáo', 'Mỗi tuần xem lại ngẫu nhiên vài chục cái', 'Không cần xem, vì chỉ là báo cáo', 'Không dùng AI, vì AI có thể sai'],
        answer: 1,
        explain: 'Từng lỗi thì nhỏ, nhưng lỗi lặp lại làm lệch cả báo cáo. Xem một phần ngẫu nhiên là đủ để bắt được loại lỗi đó với công sức vừa phải.',
        wrong: ['Đọc lại hết thì AI chẳng tiết kiệm được gì.', null, 'Báo cáo lệch sẽ dẫn đến quyết định sai, và không ai biết vì sao.', 'Sai lẻ tẻ ở việc này không gây hại lớn, từ chối là bỏ phí.'],
        see: 'Sai thì mất gì? Bốn mức kiểm soát'
      },
      {
        q: 'Khi chọn mức kiểm soát cho một việc giao cho AI, điều nào ít quan trọng nhất?',
        options: ['Sai thì thiệt hại bao nhiêu', 'Có sửa lại được không', 'AI đó do hãng nào làm', 'Có ai nhận ra chỗ sai trước khi gây hại không'],
        answer: 2,
        explain: 'Hãng nào cũng có lúc sai. Mức kiểm soát phụ thuộc vào việc, không phụ thuộc vào thương hiệu.',
        wrong: ['Đây là câu hỏi đầu tiên cần trả lời.', 'Việc đã gửi đi, đã chuyển tiền rồi thì khác hẳn việc sửa được ngay.', null, 'Không ai phát hiện kịp thì lỗi nhỏ cũng thành lớn.'],
        see: 'Sai thì mất gì? Bốn mức kiểm soát'
      }
    ]
  },

  // ================================================================
  't1-b3': {
    mistakes: [
      { wrong: 'Dùng “AI”, “học máy”, “học sâu” thay cho nhau.', fix: 'Vòng trong nằm gọn trong vòng ngoài. Nói “hệ thống này dùng học sâu” là nói nhiều hơn hẳn “hệ thống này dùng AI”.' },
      { wrong: 'Có bài toán là nghĩ ngay đến ChatGPT.', fix: 'Quy tắc nói được trong một câu thì viết một dòng luật: rẻ hơn, nhanh hơn, không bao giờ bịa.' },
      { wrong: 'Đòi dùng học máy khi chưa có dữ liệu cũ kèm kết quả.', fix: 'Không có đáp án của quá khứ thì máy không có gì để học. Hãy bắt đầu ghi lại kết quả từ hôm nay, và trong lúc chờ thì dùng luật.' }
    ],
    exercises: [
      {
        type: 'cases', support: 2, need: 8,
        title: 'Chọn cách làm cho mười bài toán',
        brief: 'Mỗi việc dưới đây chọn cách <strong>rẻ nhất mà vẫn làm được</strong>. Đọc kỹ: có quy tắc rõ không, có dữ liệu cũ kèm kết quả không, việc xoay quanh câu chữ hay con số?',
        options: ['Luật cố định', 'Học máy', 'AI tạo sinh', 'Để người làm'],
        items: [
          { t: 'Tính phí giao hàng theo cân nặng và khu vực, bảng phí do công ty đặt.', a: 0, why: 'Bảng phí chính là luật. Tra bảng thì đúng 100% và kiểm tra được.', wrong: { 1: 'Học lại một bảng phí đã có sẵn thì vừa tốn vừa có lúc sai.', 2: 'AI tạo sinh có thể tính nhầm hoặc nhớ nhầm bảng phí. Việc này cần đúng tuyệt đối.', 3: 'Người làm được, nhưng máy tra bảng nhanh hơn và không mỏi mắt.' } },
          { t: 'Đoán đơn nào dễ bị hoàn. Có 40.000 đơn cũ ghi rõ kết quả.', a: 1, why: 'Có quy luật, khó nói thành lời, và có rất nhiều đáp án của quá khứ. Đúng sở trường của học máy.', wrong: { 0: 'Bạn thử viết luật xem: khách mới, đơn đêm, địa chỉ thiếu số nhà... sẽ rất nhanh rối và bỏ sót.', 2: 'AI tạo sinh chưa từng thấy 40.000 đơn của bạn. Mô hình học trên chính dữ liệu đó sẽ đoán sát hơn và rẻ hơn nhiều cho mỗi đơn.', 3: 'Người không nhìn nổi quy luật trong 40.000 đơn.' } },
          { t: 'Gom 200 bình luận viết tự do thành 5 chủ đề chính kèm câu trích.', a: 2, why: 'Đầu vào là câu chữ tự do, đầu ra cũng là câu chữ, chưa có nhãn nào. Nhớ kiểm tra câu trích có thật.', wrong: { 0: 'Luật tìm từ khóa sẽ sót mọi cách nói khác, ví dụ “chờ dài cổ” cũng là phàn nàn về giao chậm.', 1: 'Chưa có bình luận nào được gắn nhãn chủ đề, mà 200 cái thì quá ít để huấn luyện.', 3: 'Được, nhưng tốn cả buổi cho việc AI nháp xong trong một phút.' } },
          { t: 'Kiểm tra số điện thoại khách nhập có đủ 10 chữ số và bắt đầu bằng 0.', a: 0, why: 'Một dòng luật là xong, đúng tuyệt đối.', wrong: { 1: 'Quy tắc đã rõ như vậy thì không có gì để học.', 2: 'Dùng AI tạo sinh để đếm chữ số vừa tốn tiền vừa có lúc đếm sai.', 3: 'Không ai muốn ngồi đếm chữ số cả ngày.' } },
          { t: 'Dự báo số lượng bán từng món trong tuần tới, có số liệu 3 năm.', a: 1, why: 'Đầu ra là con số, có nhiều dữ liệu cũ kèm kết quả thật.', wrong: { 0: '“Lấy bằng tuần trước” là một luật đơn giản đáng thử làm mốc so sánh, nhưng nó bỏ qua mùa vụ và lễ tết đang nằm sẵn trong 3 năm số liệu.', 2: 'Mô hình ngôn ngữ viết về dự báo thì hay, tính dự báo từ bảng số thì không phải sở trường.', 3: 'Người có kinh nghiệm nên xem lại kết quả, nhưng để đoán từng món một thì quá nhiều.' } },
          { t: 'Viết nháp thư xin lỗi khách vì giao trễ, mỗi khách một tình huống.', a: 2, why: 'Việc của câu chữ, mỗi lần một khác, và có người đọc lại trước khi gửi.', wrong: { 0: 'Thư mẫu cố định gửi cho mọi tình huống sẽ đọc rất vô tâm.', 1: 'Học máy kiểu dự đoán trả ra nhãn hoặc con số, không viết thư.', 3: 'Bạn vẫn là người duyệt và gửi, nhưng không cần viết từ trang giấy trắng.' } },
          { t: 'Đàm phán lại điều khoản với nhà cung cấp lâu năm đang giận.', a: 3, why: 'Việc của quan hệ, thương lượng và trách nhiệm. AI giúp bạn chuẩn bị, không nói thay bạn.', wrong: { 0: 'Không có quy tắc nào cho lòng tự ái.', 1: 'Mỗi lần đàm phán một khác, không có hàng nghìn ví dụ giống nhau để học.', 2: 'Dùng AI để chuẩn bị luận điểm thì tốt, giao cả cuộc đàm phán cho nó thì không.' } },
          { t: 'Phát hiện ảnh sản phẩm bị mờ. Có 8.000 ảnh cũ đã đánh dấu mờ hay rõ.', a: 1, why: 'Đầu ra là nhãn, có sẵn nhiều ví dụ có đáp án.', wrong: { 0: 'Rất khó viết luật “thế nào là mờ” cho mọi loại ảnh.', 2: 'Mô hình tạo sinh đọc được ảnh vẫn làm được, nhưng đắt hơn nhiều cho mỗi ảnh trong khi bạn đã có sẵn 8.000 nhãn.', 3: 'Ngồi soi từng ảnh là việc nên giao cho máy.' } },
          { t: 'Lấy tên, số điện thoại, địa chỉ từ tin nhắn khách viết đủ kiểu, chưa có dữ liệu gắn nhãn.', a: 2, why: 'Câu chữ tự do, chưa có nhãn. Lấy ra xong thì dùng luật kiểm tra số điện thoại.', wrong: { 0: 'Luật bắt được số điện thoại, nhưng địa chỉ viết tắt, không dấu, xuống dòng lung tung thì chịu.', 1: 'Muốn huấn luyện riêng phải ngồi gắn nhãn hàng nghìn tin trước.', 3: 'Mỗi ngày vài trăm tin thì chép tay rất chậm và cũng sai.' } },
          { t: 'Giảm 5% cho mọi đơn đặt sau 22 giờ.', a: 0, why: 'Quy tắc nằm gọn trong một câu.', wrong: { 1: 'Không có gì để dự đoán.', 2: 'Trả tiền cho mỗi lần gọi AI chỉ để so sánh giờ là lãng phí, và nó có thể tính nhầm.', 3: 'Không cần người thức đêm bấm giảm giá.' } }
        ],
        pass: ['Đúng ít nhất 8 trên 10 bài toán.'],
        hints: ['Hỏi lần lượt: nói được quy tắc trong một câu không? Có đáp án của quá khứ không? Đầu vào hoặc đầu ra có phải câu chữ tự do không?', 'Gặp việc cần đúng tuyệt đối mà quy tắc đã rõ, hãy nghi ngờ mọi lựa chọn có chữ AI.'],
        after: '<p>Ba câu hỏi theo thứ tự: <strong>có quy tắc rõ không, có dữ liệu cũ kèm kết quả không, có phải việc câu chữ không</strong>. Ở [[t4-b6]] bạn sẽ gặp lại câu hỏi này với nhiều lựa chọn hơn, kèm con số chi phí.</p>'
      },
      {
        type: 'spot', support: 2, maxFalse: 0,
        title: 'Sửa bài thuyết trình của đồng nghiệp',
        brief: 'Đồng nghiệp chuẩn bị một trang giới thiệu AI cho phòng kinh doanh và nhờ bạn xem giúp. Trang này có <strong>4 câu sai</strong>. Gạch đúng 4 câu đó.',
        parts: [
          { t: 'Mọi hệ thống học sâu đều là học máy.', good: 'Đúng: học sâu nằm trong học máy.' },
          { t: 'Phần mềm AI nào cũng phải học từ dữ liệu.', bad: 'Sai chiều: học máy là một phần của AI, nhưng có AI không học. Chương trình tìm đường ngắn nhất và hệ chuyên gia viết bằng luật đều thuộc AI mà không học từ dữ liệu.' },
          { t: 'Với học có giám sát, ta đưa ví dụ kèm đáp án để máy tự rút ra quy luật.', good: 'Đúng: “giám sát” nghĩa là có đáp án đi kèm.' },
          { t: 'Chia khách thành nhóm khi chưa ai gắn nhãn là học có giám sát.', bad: 'Chưa có nhãn thì là học không giám sát: máy tự tìm những khách giống nhau.' },
          { t: 'Mô hình học xong vẫn có thể sai khi gặp dữ liệu khác hẳn dữ liệu đã học.', good: 'Đúng, và đây là lỗi rất hay gặp ngoài đời.' },
          { t: 'Học sâu luôn tốt hơn viết luật, kể cả với việc tính thuế.', bad: 'Tính thuế có luật rõ ràng và cần đúng tuyệt đối. Dùng học sâu ở đây vừa tốn vừa có lúc sai.' },
          { t: 'ChatGPT thuộc nhóm AI tạo sinh, nằm bên trong học sâu.', good: 'Đúng: mô hình ngôn ngữ lớn là AI tạo sinh, xây bằng mạng nơ-ron nhiều lớp.' },
          { t: 'Mạng nơ-ron là bản sao thu nhỏ của bộ não nên nó cũng suy nghĩ và mệt mỏi như người.', bad: 'Nó chỉ mượn ý tưởng từ não. Bên trong là phép tính trên các con số.' },
          { t: 'Học tăng cường là thử, sai, rồi nhận thưởng khi làm tốt.', good: 'Đúng: AlphaGo và robot tập đi dùng cách này.' }
        ],
        pass: ['Gạch đủ 4 câu sai.', 'Không gạch nhầm câu đúng nào.'],
        hints: ['Vẽ ba vòng tròn lồng nhau ra giấy, rồi thử từng câu có chữ “mọi”, “nào cũng”, “luôn”.', 'Với câu nói về kiểu học, tìm xem dữ liệu có đáp án hay không.'],
        after: '<p>Những câu có “mọi”, “luôn”, “nào cũng” đáng nghi nhất. Khi giải thích AI cho người khác, sai chiều của ba vòng tròn là lỗi phổ biến nhất.</p>'
      }
    ],
    quiz: [
      {
        q: 'Phát biểu nào đúng?',
        options: ['Có hệ thống học sâu không phải là học máy', 'Mọi hệ thống AI đều dùng mạng nơ-ron', 'Có hệ thống AI không dùng học máy', 'Học máy và AI là hai tên của cùng một thứ'],
        answer: 2,
        explain: 'AI là vòng ngoài cùng. Hệ chuyên gia viết bằng luật hay chương trình tìm đường là AI mà không học từ dữ liệu.',
        wrong: ['Học sâu nằm trọn trong học máy, không có ngoại lệ.', 'Mạng nơ-ron chỉ thuộc nhóm học sâu, vòng trong cùng.', null, 'Học máy chỉ là một phần của AI.'],
        see: 'Ba vòng tròn lồng nhau'
      },
      {
        q: 'Trong học có giám sát, ta đưa cho máy cái gì để nó học?',
        options: ['Các luật “nếu... thì...”', 'Ví dụ kèm đáp án đúng', 'Dữ liệu không có đáp án', 'Công thức đã tính sẵn'],
        answer: 1,
        explain: 'Máy xem rất nhiều cặp “đầu vào, đáp án” rồi tự rút ra quy luật, gọi là mô hình.',
        wrong: ['Viết luật cho máy là lập trình truyền thống.', null, 'Không có đáp án thì là học không giám sát.', 'Có công thức sẵn thì không cần học nữa.'],
        see: 'Lập trình truyền thống và học máy khác nhau thế nào?'
      },
      {
        q: 'Một cửa hàng muốn chia khách thành các nhóm có thói quen mua giống nhau, chưa có nhãn nhóm nào. Kiểu học nào phù hợp?',
        options: ['Học có giám sát', 'Học tăng cường', 'Viết luật cố định cho từng khách', 'Học không giám sát'],
        answer: 3,
        explain: 'Không có đáp án, mục tiêu là tìm ra các nhóm tự nhiên trong dữ liệu.',
        wrong: ['Kiểu này cần nhãn nhóm có sẵn, mà cửa hàng chưa có.', 'Kiểu này cần một môi trường để thử và phần thưởng, không khớp với việc chia nhóm.', 'Nếu biết trước luật chia nhóm thì đã không cần tìm.', null],
        see: 'Ba kiểu học máy cơ bản'
      },
      {
        q: 'Kẻ gửi thư rác đổi cách viết mỗi tuần. Vì sao học máy theo kịp tốt hơn luật viết tay?',
        options: ['Nó học lại từ những thư mới bị báo cáo', 'Nó không bao giờ phân loại sai', 'Nó đọc thư nhanh hơn nên bắt được nhiều hơn', 'Luật viết tay không dùng được cho chữ'],
        answer: 0,
        explain: 'Lợi thế của học máy là cập nhật quy luật từ dữ liệu mới. Luật viết tay phải có người phát hiện mánh mới rồi viết thêm.',
        wrong: [null, 'Nó vẫn sai, thỉnh thoảng bạn vẫn phải mở mục Spam tìm thư thật.', 'Tốc độ không phải vấn đề, máy chạy luật còn nhanh hơn.', 'Luật tìm từ khóa vẫn dùng được, chỉ là dễ bị qua mặt bằng cách viết “tr.ú.n.g”.'],
        see: 'Lập trình truyền thống và học máy khác nhau thế nào?'
      },
      {
        q: 'Công ty quy định: đơn trên 2 triệu được miễn phí giao. Nên làm bằng gì?',
        options: ['Mô hình học từ các đơn cũ', 'Hỏi chatbot cho từng đơn', 'Một dòng luật cố định', 'Mạng nơ-ron nhiều lớp'],
        answer: 2,
        explain: 'Quy tắc nằm gọn trong một câu và phải đúng tuyệt đối. Luật cố định rẻ nhất, nhanh nhất, không sai.',
        wrong: ['Không có gì để đoán, quy tắc đã có sẵn.', 'Tốn tiền cho mỗi đơn mà vẫn có lúc trả lời sai.', null, 'Đây là dùng búa tạ đập ruồi.'],
        see: 'Chọn luật, học máy, AI tạo sinh hay để người làm?'
      },
      {
        q: 'Cần lấy tên, số điện thoại, địa chỉ từ tin nhắn khách viết đủ kiểu. Chưa có dữ liệu gắn nhãn. Bắt đầu thế nào vừa nhanh vừa an toàn?',
        options: ['Viết luật cho mọi kiểu tin nhắn có thể xảy ra', 'AI tạo sinh lấy thông tin, luật kiểm tra lại', 'Gắn nhãn 100.000 tin rồi huấn luyện mô hình riêng', 'AI tạo sinh lấy thông tin, đưa thẳng vào đơn hàng'],
        answer: 1,
        explain: 'AI tạo sinh giỏi đọc câu chữ lộn xộn, luật thì chắc chắn ở phần kiểm tra được. Kết hợp hai thứ bù cho nhau.',
        wrong: ['Không ai lường hết được mọi cách viết, đó là điểm yếu của luật.', null, 'Có thể tốt về sau, nhưng mất hàng tháng mới bắt đầu dùng được.', 'Thiếu bước kiểm tra thì số điện thoại sai sẽ đi thẳng vào đơn.'],
        see: 'Chọn luật, học máy, AI tạo sinh hay để người làm?'
      }
    ]
  },

  // ================================================================
  't1-b4': {
    mistakes: [
      { wrong: 'Suy từ việc khó sang việc dễ: “nó giải được toán Olympic thì đếm mấy cái ghế trong ảnh có gì khó”.', fix: 'Năng lực AI lồi lõm như răng cưa. Muốn biết nó làm được việc của bạn không thì thử đúng việc đó, trên dữ liệu của bạn.' },
      { wrong: 'Thấy “chính xác 95%” là yên tâm.', fix: 'Hỏi 95% trên tập nào và bỏ sót bao nhiêu ca quan trọng. Với sự việc hiếm, đoán “không có gì” cho tất cả cũng ra con số rất đẹp.' },
      { wrong: 'Lấy một nhiệm vụ để kết luận cho cả một nghề.', fix: 'Liệt kê 10 nhiệm vụ trong nghề đó rồi xét từng cái. Thường AI làm được vài cái, giúp được vài cái, và không chạm tới phần còn lại.' }
    ],
    exercises: [
      {
        type: 'spot', support: 2, maxFalse: 0,
        title: 'Soi một bản tin AI',
        brief: 'Bên trên là báo cáo thử nghiệm, bên dưới là bản tin viết lại từ báo cáo đó (cả hai do khóa học soạn cho bài tập). Gạch những câu <strong>nói quá hoặc không có trong báo cáo</strong>. Có 5 câu như vậy.',
        sourceTitle: 'Báo cáo thử nghiệm',
        source: '<p>Phần mềm được thử trên 2.000 ảnh X-quang phổi của <strong>một</strong> bệnh viện, trong đó 200 ảnh có viêm phổi.</p><p>Tỷ lệ phân loại đúng tính trên cả 2.000 ảnh: <strong>94%</strong>. Trong 200 ảnh có bệnh, phần mềm <strong>bỏ sót 36 ảnh (18%)</strong>.</p><p>Mọi ảnh đều được bác sĩ đọc lại. Thử nghiệm không so sánh phần mềm với bác sĩ. Bước tiếp theo: thử ở hai bệnh viện dùng máy chụp khác.</p>',
        lead: 'Bản tin: bấm vào câu bạn cho là nói quá',
        parts: [
          { t: 'Một phần mềm AI vừa được thử trên 2.000 ảnh X-quang phổi.', good: 'Câu này đúng nguyên văn báo cáo.' },
          { t: 'Phần mềm phát hiện được 94% số ca viêm phổi.', bad: '94% là tỷ lệ đúng trên cả 2.000 ảnh, phần lớn là ảnh không bệnh. Với ảnh có bệnh nó bỏ sót 18%, tức chỉ phát hiện 82%.' },
          { t: 'Trong lúc thử nghiệm, bác sĩ vẫn đọc lại toàn bộ ảnh.', good: 'Đúng, báo cáo ghi rõ mọi ảnh đều được đọc lại.' },
          { t: 'Kết quả cho thấy AI đã vượt bác sĩ chẩn đoán hình ảnh.', bad: 'Báo cáo nói rõ thử nghiệm không so sánh với bác sĩ.' },
          { t: 'Phần mềm bỏ sót 36 trong 200 ảnh có viêm phổi.', good: 'Đúng số liệu của báo cáo.' },
          { t: 'Các bệnh viện trên cả nước có thể dùng ngay.', bad: 'Mới thử ở một bệnh viện, và chính nhóm nghiên cứu còn phải thử với máy chụp khác.' },
          { t: 'Nghề đọc phim X-quang sẽ biến mất trong 5 năm tới.', bad: 'Không có dữ liệu nào cho câu này. Phân loại ảnh chỉ là một nhiệm vụ trong nghề.' },
          { t: 'Nhờ thấu hiểu nỗi lo của bệnh nhân, AI đưa ra kết luận nhẹ nhàng hơn.', bad: 'Gán cảm xúc cho máy. Phần mềm chỉ phân loại ảnh, không nói chuyện với bệnh nhân.' },
          { t: 'Nhóm nghiên cứu sẽ thử tiếp ở hai bệnh viện dùng máy chụp khác.', good: 'Đúng với phần cuối báo cáo.' }
        ],
        pass: ['Gạch đủ 5 câu nói quá.', 'Không gạch nhầm câu đúng nào.'],
        hints: ['Lấy từng con số trong bản tin, tìm lại xem trong báo cáo nó tính trên nhóm nào.', '94% tính trên 2.000 ảnh. Có bao nhiêu ảnh bệnh, và bao nhiêu trong đó bị bỏ sót?', 'Rà theo năm chỗ hay nói quá: con số, so với người, áp dụng rộng, nghề biến mất, gán cảm xúc.'],
        after: '<p>Con số 94% không sai, nhưng gắn nó vào “số ca viêm phổi” thì sai hẳn nghĩa. Từ giờ, thấy một tỷ lệ phần trăm là hỏi: <strong>phần trăm của cái gì?</strong> Bạn sẽ tự tính hai con số này ở [[t3-b4]].</p>'
      },
      {
        type: 'write', support: 2,
        title: 'Trả lời sếp về AGI',
        brief: 'Sếp chuyển cho bạn một bài viết: <em>“AGI đã đến! Từ năm sau doanh nghiệp không cần nhân viên văn phòng nữa.”</em> kèm câu hỏi: “Mình có nên dừng tuyển người không?”. Viết tin trả lời sếp trong 80 đến 150 từ, giọng tôn trọng, không giễu bài viết.',
        fields: [{ label: 'Tin trả lời của bạn', rows: 8, min: 70, placeholder: 'Em đã đọc bài anh gửi...' }],
        must: [
          { re: /thử|kiểm tra|đo|thí điểm/i, why: 'Bạn chưa đề xuất một cách để thử hoặc đo trên việc thật của công ty. Phản biện mà không có đề xuất thì sếp vẫn chưa biết nên làm gì.' }
        ],
        pass: ['Viết từ 70 từ trở lên, có đề xuất một việc cụ thể để thử.', 'Tự chấm đủ 5 ý khi so với bài mẫu.'],
        rubric: [
          { t: 'Hỏi lại hoặc chỉ ra rằng “AGI” trong bài không được định nghĩa rõ.', fix: 'Thêm một câu: bài viết hiểu AGI là gì, và dựa vào bằng chứng nào?' },
          { t: 'Nói được AI hiện nay làm tốt gì, còn hỏng ở đâu, ít nhất mỗi bên một ví dụ.', fix: 'Thêm một ví dụ mỗi bên: soạn nháp email thì tốt, còn con số và cam kết với khách thì phải có người kiểm tra.' },
          { t: 'Tách nhiệm vụ khỏi công việc: AI thay được vài việc, không thay cả vị trí.', fix: 'Nêu tên hai nhiệm vụ cụ thể AI làm được trong vị trí đang tuyển, và hai nhiệm vụ nó không làm được.' },
          { t: 'Đề xuất một thử nghiệm nhỏ, có thời hạn và con số để quyết định.', fix: 'Ví dụ: “thử 2 tuần với việc trả lời khách hỏi giá, đo số phút tiết kiệm mỗi ngày”.' },
          { t: 'Trả lời thẳng câu hỏi của sếp: dừng tuyển hay không.', fix: 'Mở đầu bằng câu trả lời, rồi mới giải thích.' }
        ],
        model: '<p>Em nghĩ chưa nên dừng tuyển ạ, nhưng nên thử AI ngay trong tháng này.</p><p>Bài viết nói “AGI đã đến” mà không nói AGI nghĩa là gì, cũng không dẫn số liệu, nên em chưa thấy căn cứ để đổi kế hoạch nhân sự. Hiện AI soạn email, tóm tắt họp và trả lời câu hỏi lặp lại khá tốt. Nhưng nó vẫn bịa số liệu, và không chịu trách nhiệm với khách thay mình được.</p><p>Vị trí mình đang tuyển có khoảng mười đầu việc, theo em AI đỡ được ba. Em đề xuất thử hai tuần với việc trả lời khách hỏi giá và làm biên bản họp, đo số giờ tiết kiệm mỗi ngày và số lỗi phải sửa. Có số rồi mình quyết định tuyển một hay hai người.</p>',
        hints: ['Ba câu hỏi khi nghe tin về AGI: định nghĩa là gì, bằng chứng nào, người nói có lợi ích gì?', 'Sếp cần quyết định. Mở đầu bằng câu trả lời, kết thúc bằng một việc làm được trong hai tuần.'],
        after: '<p>Cách trả lời này dùng được cho gần như mọi tin gây sốc về AI: trả lời thẳng, nêu cái đã biết, tách nhiệm vụ khỏi nghề, đề nghị thử nhỏ có đo.</p>'
      }
    ],
    quiz: [
      {
        q: 'Một mô hình giải được đề Olympic Toán nhưng đọc sai đồng hồ kim. Bạn rút ra điều gì cho công việc của mình?',
        options: ['Đề Olympic thật ra không khó', 'Phải thử AI trên đúng việc của mình', 'Mô hình sắp đạt AGI, chỉ thiếu chút nữa', 'Không nên dùng AI cho việc gì cả'],
        answer: 1,
        explain: 'Năng lực AI lồi lõm: giỏi việc khó không bảo đảm làm được việc dễ. Cách duy nhất để biết là thử trên việc của bạn.',
        wrong: ['Đề rất khó. Điều lạ là AI giỏi cái khó mà hỏng cái dễ.', null, 'Thành tích ở một bài thi không cho biết khoảng cách đến AGI, thứ còn chưa có định nghĩa thống nhất.', 'Nó vẫn rất hữu ích ở những việc nó làm tốt, miễn là bạn đã thử.'],
        see: 'Tranh luận về AGI hiện nay (2025–2026)'
      },
      {
        q: 'Chatbot đưa tên sách, tác giả, năm xuất bản rất cụ thể, nhưng tra không thấy cuốn đó. Vì sao?',
        options: ['Nó viết tiếp cho hợp lý, không tra xem có thật', 'Nó cố ý lừa để bạn khỏi hỏi thêm', 'Dữ liệu của nó bị virus', 'Cuốn sách có thật nhưng vừa bị gỡ khỏi mọi trang bán sách'],
        answer: 0,
        explain: 'Đó là ảo giác. Mô hình được huấn luyện để viết tiếp cho hợp lý, và một cái tên sách bịa trông y như tên sách thật.',
        wrong: [null, 'Nó không có ý định gì cả, kể cả ý định lừa.', 'Đây là hành vi tự nhiên của loại mô hình này, không phải sự cố.', 'Có thể xảy ra nhưng rất hiếm. Khi tra không thấy, khả năng cao nhất là nó chưa từng tồn tại.'],
        see: 'AI hôm nay còn gặp khó ở đâu?'
      },
      {
        q: 'Công ty huấn luyện AI lọc hồ sơ từ 10 năm tuyển dụng cũ, trong đó rất ít nữ được nhận. Điều gì dễ xảy ra?',
        options: ['AI công bằng hơn người vì nó là máy', 'AI tự nhận ra và bỏ qua giới tính', 'AI không chạy được vì thiếu dữ liệu về nữ', 'AI chấm thấp hồ sơ của nữ'],
        answer: 3,
        explain: 'Với máy, “người giống những người từng được nhận” là đáp án đúng. Dữ liệu lệch thì kết quả lệch, lại khoác vẻ khách quan.',
        wrong: ['Máy học từ quyết định của người, nên học luôn cả thiên lệch của người.', 'Bỏ cột giới tính cũng chưa đủ: tên trường, câu lạc bộ, khoảng nghỉ thai sản vẫn để lộ.', 'Nó vẫn chạy và vẫn cho điểm, đó mới là điều đáng lo.', null],
        see: 'Những lầm tưởng phổ biến về AI'
      },
      {
        q: '“AI phát hiện ung thư chính xác 99%.” Câu nào cần hỏi trước tiên?',
        options: ['Bao giờ hãng ra bản đúng 100%?', 'AI này của nước nào?', 'Bỏ sót bao nhiêu ca bệnh?', 'Nó có dùng mạng nơ-ron không?'],
        answer: 2,
        explain: 'Nếu cứ 1.000 người mới có 10 người bệnh, luôn nói “không bệnh” cũng đúng 99%. Con số cần biết là bỏ sót bao nhiêu trong 10 người đó.',
        wrong: ['Con số hiện tại còn chưa rõ nghĩa thì chưa nên hỏi chuyện tương lai.', 'Quốc tịch của phần mềm không làm con số rõ hơn.', null, 'Biết kỹ thuật bên trong không cho biết nó bỏ sót bao nhiêu người.'],
        see: 'Năm chỗ hay nói quá trong tin về AI'
      },
      {
        q: 'AI soạn được email và tóm tắt cuộc họp. Kết luận nào hợp lý về nghề trợ lý văn phòng?',
        options: ['Nghề này sẽ biến mất trong năm nay', 'Vài nhiệm vụ được tự động hóa, nghề thay đổi', 'Không ảnh hưởng gì', 'Chỉ những người lớn tuổi, chậm công nghệ bị ảnh hưởng'],
        answer: 1,
        explain: 'Một nghề gồm nhiều nhiệm vụ. AI thường thay từng nhiệm vụ, phần còn lại thay đổi theo.',
        wrong: ['Hai nhiệm vụ không phải là cả nghề: còn sắp lịch, lo hậu cần, xử lý chuyện phát sinh với người thật.', null, 'Hai việc đó chiếm khá nhiều thời gian, nên chắc chắn có thay đổi.', 'Ảnh hưởng tùy vào nhiệm vụ, không tùy vào tuổi.'],
        see: 'Những lầm tưởng phổ biến về AI'
      },
      {
        q: 'Mô hình đọc ảnh X-quang chạy tốt ở bệnh viện A, kém hẳn ở bệnh viện B. Nguyên nhân hay gặp nhất?',
        options: ['Mô hình chạy lâu nên giảm chất lượng', 'Bác sĩ ở B bấm sai nút', 'Bệnh viện B có nhiều ảnh hơn', 'Dữ liệu ở B khác dữ liệu đã học'],
        answer: 3,
        explain: 'Mô hình chỉ đáng tin trên dữ liệu giống những gì nó đã học. Đổi máy chụp là đổi dữ liệu.',
        wrong: ['Mô hình không mỏi. Nếu nó kém đi theo thời gian thì do dữ liệu bên ngoài đổi.', 'Có thể xảy ra nhưng không giải thích được kết quả kém đều ở mọi ca.', 'Số lượng ảnh không làm một mô hình đã học xong kém đi.', null],
        see: 'AI hôm nay còn gặp khó ở đâu?'
      }
    ]
  },

  // ================================================================
  't1-b2': {
    mistakes: [
      { wrong: 'Học thuộc năm và tên sự kiện.', fix: 'Quên năm cũng được. Cần nhớ là <em>vì sao</em> mỗi làn sóng lên rồi xuống, để nhận ra dấu hiệu đó trong lời chào hàng hôm nay.' },
      { wrong: 'Nghĩ rằng ChatGPT đột nhiên xuất hiện năm 2022.', fix: 'Nó đứng trên hàng chục năm tích lũy: mạng nơ-ron, dữ liệu Internet, chip đồ họa, kiến trúc Transformer năm 2017.' },
      { wrong: 'Kết luận “lần này cũng sẽ có mùa đông” hoặc “lần này khác hẳn”.', fix: 'Không ai biết chắc. Việc của bạn là đánh giá từng lời hứa bằng bốn câu hỏi, không phải đoán tương lai của cả ngành.' }
    ],
    exercises: [
      {
        type: 'cases', support: 2, need: 7,
        title: 'Soi lời chào bán bằng bài học lịch sử',
        brief: 'Một công ty chào bán “hệ thống AI kế toán”. Dưới đây là 8 ý trong buổi giới thiệu. Với mỗi ý, chọn bài học lịch sử mà nó đụng phải, hoặc “không thấy vấn đề”.',
        options: ['Hứa quá bằng chứng', 'Giòn khi gặp trường hợp lạ', 'Khó bảo trì', 'Không thấy vấn đề'],
        items: [
          { t: 'Hệ thống gồm 4.000 luật do chuyên gia viết. Gặp hóa đơn không khớp luật nào thì dừng, chờ người xử lý.', a: 1, why: 'Đúng kiểu hệ chuyên gia: ra ngoài luật là bó tay. Phải hỏi bao nhiêu phần trăm hóa đơn thật rơi vào trường hợp này.', wrong: { 0: 'Họ nói thật về giới hạn, nên không phải hứa quá. Vấn đề nằm ở chính giới hạn đó.', 2: 'Bảo trì 4.000 luật cũng đáng lo, nhưng câu này đang nói về lúc gặp hóa đơn lạ.', 3: 'Nếu 30% hóa đơn của bạn không khớp luật thì nhân viên vẫn làm gần như cũ.' } },
          { t: 'Mỗi lần quy định thuế đổi, bên bán sửa tay từng luật liên quan, tính phí theo giờ.', a: 2, why: 'Chi phí sửa luật chính là thứ đã làm hệ chuyên gia sụp đổ. Quy định thuế thì đổi thường xuyên.', wrong: { 0: 'Họ không hứa gì quá ở đây, họ nói rõ là có tính phí.', 1: 'Đây là chuyện quy định đổi, không phải gặp hóa đơn lạ.', 3: 'Hãy nhân số lần đổi quy định mỗi năm với phí theo giờ.' } },
          { t: 'Sang năm, hệ thống sẽ tự làm hết việc của phòng kế toán.', a: 0, why: 'Không có mốc trung gian, không có bằng chứng. Hai mùa đông AI đều bắt đầu từ những câu như vậy.', wrong: { 1: 'Câu này không nói về trường hợp lạ, nó hứa về tương lai.', 2: 'Câu này không nói về sửa chữa.', 3: 'Một lời hứa lớn không kèm số liệu nào là một vấn đề.' } },
          { t: 'Đã chạy 8 tháng ở 3 công ty cùng ngành, có số liệu trước và sau, anh chị cứ gọi hỏi họ.', a: 3, why: 'Chạy thật, đủ lâu, có số, kiểm chứng được. Đây là câu bạn muốn nghe.', wrong: { 0: 'Bằng chứng có thật và bạn tự kiểm tra được bằng một cuộc gọi.', 1: 'Chưa thấy dấu hiệu đó trong câu này. Bạn có thể hỏi thêm ba công ty kia về hóa đơn lạ.', 2: 'Câu này nói về kết quả đã đạt được.' } },
          { t: 'Người viết bộ luật đã nghỉ việc, tài liệu đang được bổ sung.', a: 2, why: 'Không ai hiểu hệ thống thì mỗi lần sửa là một lần đánh cược.', wrong: { 0: 'Họ không hứa gì. Họ vô tình để lộ một rủi ro.', 1: 'Rủi ro ở đây là không ai sửa được, chưa phải chuyện gặp trường hợp lạ.', 3: 'Nếu mai cần sửa gấp thì ai làm?' } },
          { t: 'Bản chạy thử đúng 100% trên 12 hóa đơn mẫu do bên bán chọn.', a: 0, why: 'Mười hai mẫu tự chọn không nói lên gì. Hãy xin chạy trên 200 hóa đơn thật của bạn, gồm cả cái nhàu và cái viết tay.', wrong: { 1: 'Bạn chưa biết nó xử lý trường hợp lạ thế nào, vì họ chỉ cho xem mẫu đẹp. Lỗi ở câu này là bằng chứng quá yếu.', 2: 'Không liên quan đến sửa chữa.', 3: '100% trên mẫu do người bán chọn là con số đẹp nhất và vô nghĩa nhất.' } },
          { t: 'Hóa đơn viết tay hoặc chụp nghiêng thì hệ thống vẫn nhập, nhưng hay sai mà không báo.', a: 1, why: 'Đây còn tệ hơn dừng lại: sai mà không ai biết. Khi hỏi về trường hợp lạ, phải hỏi cả “nó có báo cho tôi không”.', wrong: { 0: 'Họ đang thừa nhận điểm yếu, không phải hứa quá.', 2: 'Sửa được hay không là chuyện sau. Trước mắt là nó hỏng ở trường hợp lạ.', 3: 'Sai trong im lặng là kiểu hỏng nguy hiểm nhất với kế toán.' } },
          { t: 'Hợp đồng ghi: sau 2 tháng không giảm được 30% thời gian nhập liệu thì hoàn tiền.', a: 3, why: 'Có con số, có thời hạn, có người chịu trách nhiệm. Nhớ thống nhất trước cách đo 30%.', wrong: { 0: 'Lời hứa này có con số và có hậu quả nếu không đạt, khác hẳn hứa suông.', 1: 'Câu này nói về cam kết kết quả.', 2: 'Câu này nói về cam kết kết quả.' } }
        ],
        pass: ['Đúng ít nhất 7 trên 8 ý.'],
        hints: ['Với mỗi ý, hỏi: nó nói về bằng chứng, về trường hợp lạ, hay về việc sửa đổi sau này?', 'Người bán thừa nhận điểm yếu thì không phải là hứa quá. Hãy gọi tên đúng điểm yếu đó.'],
        after: '<p>Bốn câu hỏi mang theo vào mọi buổi chào hàng: <strong>chạy thật ở đâu, gặp cái lạ thì sao, ai sửa khi quy định đổi, đo bằng số nào</strong>. Bạn cũng sẽ dùng chúng để tự vấn sản phẩm của mình ở [[t5]].</p>'
      }
    ],
    quiz: [
      {
        q: 'Sự kiện nào thường được coi là lúc ngành AI chính thức ra đời?',
        options: ['Hội thảo Dartmouth năm 1956', 'Deep Blue thắng Kasparov năm 1997', 'Bài báo về Transformer năm 2017', 'ChatGPT ra mắt năm 2022'],
        answer: 0,
        explain: 'Tên gọi “artificial intelligence” được dùng trong bản đề xuất cho hội thảo này.',
        wrong: [null, 'Lúc đó ngành AI đã hơn 40 tuổi.', 'Transformer mở ra thời mô hình ngôn ngữ lớn, không phải khai sinh cả ngành.', 'ChatGPT đưa AI đến với số đông, còn ngành đã có từ hơn 60 năm trước.'],
        see: 'Khởi đầu: câu hỏi của Turing và mùa hè ở Dartmouth'
      },
      {
        q: 'Điều gì giống nhau ở cả hai mùa đông AI?',
        options: ['Chính phủ các nước cấm nghiên cứu', 'Máy tính bị hỏng hàng loạt', 'Lời hứa vượt xa kết quả', 'Các nhà khoa học chuyển hết sang ngành khác'],
        answer: 2,
        explain: 'Kỹ thuật vẫn tiến bộ chậm rãi, nhưng kỳ vọng tăng nhanh hơn nhiều. Khoảng cách đó làm nguồn tiền cạn.',
        wrong: ['Không ai cấm. Người ta ngừng cấp tiền vì thất vọng.', 'Máy yếu là một hạn chế, nhưng không phải sự cố hỏng hóc.', null, 'Nhiều người vẫn tiếp tục làm, và chính họ tạo ra học sâu sau này.'],
        see: 'Những mùa đông AI và thời của hệ chuyên gia'
      },
      {
        q: 'Hệ chuyên gia từng giúp được doanh nghiệp. Vì sao cuối cùng vẫn sụp đổ?',
        options: ['Vì các chuyên gia không viết được luật nào đúng', 'Vì sửa luật tốn kém, gặp việc lạ thì bó tay', 'Vì Internet ra đời làm chúng bị cấm', 'Vì chúng học quá nhiều từ dữ liệu'],
        answer: 1,
        explain: 'Luật càng nhiều càng khó sửa, và đời thật luôn có tình huống chưa ai viết.',
        wrong: ['Nhiều luật rất đúng, như hệ XCON của DEC. Vấn đề là số lượng và việc sửa.', null, 'Không có chuyện cấm.', 'Ngược lại: chúng không học từ dữ liệu, mọi thứ do người viết tay.'],
        see: 'Những mùa đông AI và thời của hệ chuyên gia'
      },
      {
        q: 'Vì sao năm 2012, khi AlexNet thắng cuộc thi ImageNet, là một bước ngoặt?',
        options: ['Lần đầu tiên máy tính biết chơi cờ', 'Lần đầu tiên người dùng phổ thông trò chuyện được với AI', 'Lúc thuật ngữ AI ra đời', 'Mạng nơ-ron sâu thắng cách biệt, cả ngành đổi hướng'],
        answer: 3,
        explain: 'Cách biệt lớn thuyết phục giới nghiên cứu và doanh nghiệp dồn lực vào học sâu.',
        wrong: ['Máy đã chơi cờ từ những năm 1950.', 'Đó là chuyện của cuối năm 2022.', 'Thuật ngữ có từ năm 1956.', null],
        see: 'Chuyển sang học từ dữ liệu: Deep Blue, ImageNet và AlphaGo'
      },
      {
        q: 'Điểm mới của các mô hình suy luận từ cuối năm 2024 là gì?',
        options: ['Được viết hoàn toàn bằng luật tay', 'Không cần dữ liệu huấn luyện', 'Dùng thêm tính toán lúc trả lời', 'Không bao giờ trả lời sai'],
        answer: 2,
        explain: 'Trước đó người ta chủ yếu làm mô hình to hơn. Mô hình suy luận cho thấy “nghĩ lâu hơn lúc trả lời” cũng giúp giỏi lên, đổi lại tốn thời gian và tiền hơn.',
        wrong: ['Chúng vẫn là mạng nơ-ron học từ dữ liệu.', 'Chúng vẫn được huấn luyện trên lượng dữ liệu khổng lồ, cộng thêm học tăng cường.', null, 'Chúng vẫn sai, chỉ là ít hơn ở toán và lập trình.'],
        see: 'Từ 2023 đến nay: mô hình lớn, suy luận, tác tử và luật AI'
      },
      {
        q: 'Luật Trí tuệ nhân tạo của Việt Nam (hiệu lực từ 1/3/2026) quản lý AI theo cách nào?',
        options: ['Cấm mọi AI tạo sinh', 'Phân loại theo ba mức rủi ro', 'Bắt mọi ứng dụng xin phép trước khi chạy', 'Chỉ áp dụng cho cơ quan nhà nước'],
        answer: 1,
        explain: 'Rủi ro càng cao thì nghĩa vụ càng nặng, giống cách tiếp cận của châu Âu.',
        wrong: ['Luật cấm một số hành vi, như dùng deepfake để lừa đảo, không cấm cả một công nghệ.', null, 'Doanh nghiệp tự đánh giá mức rủi ro thay vì xin phép trước cho mọi thứ.', 'Luật áp dụng cho cả doanh nghiệp và cá nhân tham gia hoạt động AI tại Việt Nam.'],
        see: 'Từ 2023 đến nay: mô hình lớn, suy luận, tác tử và luật AI'
      },
      {
        q: 'Bên bán cho xem bản chạy thử đúng 100% trên 12 ví dụ do họ chọn. Bạn nên làm gì?',
        options: ['Ký ngay kẻo hết ưu đãi', 'Từ chối, vì AI nào cũng sai', 'Xin họ cho xem thêm 12 ví dụ nữa cho chắc', 'Xin chạy trên dữ liệu thật của mình'],
        answer: 3,
        explain: 'Chỉ dữ liệu của bạn mới cho biết nó làm được việc của bạn không. Trường hợp khó cho biết nó hỏng thế nào.',
        wrong: ['12 ví dụ đẹp chưa nói lên điều gì.', 'Sai một phần vẫn có thể hữu ích. Điều cần biết là sai bao nhiêu và sai ở đâu.', 'Thêm ví dụ do họ chọn thì vẫn là họ chọn.', null],
        see: 'Dùng lịch sử để soi một lời hứa hôm nay'
      }
    ]
  }
};

// ================================================================
// Đề thi chương: tình huống mới, không lặp lại câu trong bài
export const exam = [
  {
    lesson: 't1-b1', see: 'Ba câu hỏi để tự phân loại',
    q: 'Tòa nhà quảng cáo “thang máy AI”. Kỹ thuật viên nói: thang tới các tầng có người bấm, theo thứ tự cài sẵn. Nhận xét nào đúng?',
    options: ['Đây là AI vì nó tự chạy cả ngày', 'Đây là tự động hóa theo luật', 'Đây là AI vì nó phục vụ nhiều người', 'Chưa phải AI vì nó không nói chuyện'],
    answer: 1,
    explain: 'Thứ tự do người cài, không rút ra từ dữ liệu nào. Tự chạy không đồng nghĩa với biết học.',
    wrong: ['Chuông trường tự reo cả ngày cũng không phải AI. Hãy hỏi quy tắc từ đâu ra.', null, 'Số người dùng không liên quan.', 'Kết luận “chưa phải AI” đúng nhưng lý do sai: nhiều AI không nói chuyện.']
  },
  {
    lesson: 't1-b1', see: 'Hai đặc điểm cốt lõi: tự chủ và thích nghi',
    q: 'Hệ thống nào thể hiện rõ nhất tính thích nghi?',
    options: ['Đèn hành lang bật khi có người đi qua', 'Máy bán nước nhận tiền, trả lon và báo khi sắp hết hàng', 'Ứng dụng cho bạn gặp lại đúng những từ hay quên', 'Lịch nhắc uống thuốc lúc 8 giờ'],
    answer: 2,
    explain: 'Nó thay đổi theo kết quả học của chính bạn. Ba cái còn lại phản ứng giống hệt nhau mọi ngày.',
    wrong: ['Đèn phản ứng với cảm biến, hôm nào cũng như hôm nào.', 'Máy làm đúng quy trình cài sẵn.', null, 'Giờ nhắc do bạn đặt, nó không đổi theo thói quen.']
  },
  {
    lesson: 't1-b1', see: 'Máy có thật sự "nghĩ" không? Hai thí nghiệm tư duy nổi tiếng',
    q: 'Hai đồng nghiệp cãi nhau cả buổi: “chatbot này có thật sự hiểu không”. Câu nào đưa cuộc họp về chỗ dùng được?',
    options: ['Nó làm đúng bao nhiêu phần trăm, sai ở đâu?', 'Nó có vượt qua phép thử Turing không?', 'Nó có ý thức từ phiên bản nào?', 'Mở chatbot lên, hỏi thẳng xem nó có hiểu không'],
    answer: 0,
    explain: 'Câu hỏi triết học chưa có lời giải, còn tỷ lệ đúng và chỗ sai thì đo được ngay chiều nay.',
    wrong: [null, 'Qua được phép thử này cũng không cho biết nó có làm đúng việc của bạn không.', 'Chưa có bằng chứng khoa học nào về ý thức ở AI, và câu này không giúp quyết định gì.', 'Nó sẽ trả lời trôi chảy theo cả hai hướng, tùy cách bạn hỏi.']
  },
  {
    lesson: 't1-b5', see: 'Bên trong vài ứng dụng quen thuộc',
    q: 'Ứng dụng giao đồ ăn gợi ý theo lịch sử đặt món của bạn. Tuần này bạn bắt đầu ăn chay. Điều gì dễ xảy ra?',
    options: ['Nó đổi sang món chay ngay hôm nay', 'Nó vẫn gợi ý món thịt một thời gian', 'Nó báo lỗi vì bạn đổi thói quen', 'Nó hỏi bác sĩ dinh dưỡng rồi gợi ý lại'],
    answer: 1,
    explain: 'Hệ thống chỉ biết những gì dữ liệu cho nó biết. Phải có đủ đơn chay thì gợi ý mới đổi.',
    wrong: ['Nó không có cách nào biết ý định của bạn nếu bạn chưa thể hiện qua hành vi.', null, 'Đổi thói quen là chuyện bình thường với nó, chỉ là phản ứng chậm.', 'Nó không làm việc gì ngoài dự đoán từ dữ liệu.']
  },
  {
    lesson: 't1-b5', see: 'Sai thì mất gì? Bốn mức kiểm soát',
    q: 'Việc nào nên để ở mức “AI đề xuất, người duyệt từng việc”?',
    options: ['Gợi ý ảnh trùng để xóa, ảnh xóa vẫn nằm trong thùng rác 30 ngày', 'Gắn nhãn 10.000 bình luận để thống kê', 'Soạn thư nhắc nợ gửi khách, có số tiền và hạn trả', 'Đoán từ tiếp theo khi gõ phím'],
    answer: 2,
    explain: 'Sai số tiền hoặc gửi nhầm người thì mất khách, thậm chí rắc rối pháp lý, mà người phụ trách đối chiếu sổ nợ chỉ mất một phút.',
    wrong: ['Lấy lại được trong 30 ngày nên cái giá khi sai rất thấp.', 'Số lượng quá lớn so với giá trị từng cái, xem lại một phần là đủ.', null, 'Sai thì bạn gõ tiếp là xong.']
  },
  {
    lesson: 't1-b5', see: 'Sai thì mất gì? Bốn mức kiểm soát',
    q: 'Phòng khám muốn AI đọc triệu chứng rồi tự gửi đơn thuốc cho bệnh nhân, không bác sĩ nào xem. Vấn đề lớn nhất là gì?',
    options: ['AI viết đơn chậm hơn bác sĩ', 'Bệnh nhân lớn tuổi khó dùng ứng dụng trên điện thoại', 'Chi phí tiền điện', 'Sai thì gây hại, mà không ai kiểm tra trước'],
    answer: 3,
    explain: 'Hậu quả nặng, không sửa lại được, không ai phát hiện kịp: cả ba câu hỏi đều cho câu trả lời xấu nhất.',
    wrong: ['Tốc độ không phải vấn đề, và AI thường nhanh hơn.', 'Đáng quan tâm nhưng khắc phục được, không phải rủi ro lớn nhất.', 'Không đáng kể so với rủi ro sức khỏe.', null]
  },
  {
    lesson: 't1-b5', see: 'Mặt trái cần tỉnh táo',
    q: 'Con gái bạn “gọi video” khóc, nói gặp tai nạn, cần 30 triệu ngay. Hình giật, tiếng lệch môi. Việc đầu tiên nên làm?',
    options: ['Chuyển trước, hỏi sau, vì tính mạng là trên hết', 'Tắt máy và gọi vào số quen của con', 'Hỏi con học trường nào', 'Quay màn hình lại làm bằng chứng rồi chuyển'],
    answer: 1,
    explain: 'Một cuộc gọi lại mất 30 giây và gần như loại bỏ được trò giả mạo. Kẻ gian luôn thúc ép để bạn bỏ qua bước này.',
    wrong: ['Đây đúng là phản ứng mà kịch bản lừa đảo nhắm tới. Gọi lại chỉ mất nửa phút.', null, 'Trường học tra trên mạng xã hội là ra.', 'Có bằng chứng thì tiền vẫn mất.']
  },
  {
    lesson: 't1-b3', see: 'Chọn luật, học máy, AI tạo sinh hay để người làm?',
    q: 'Kho có 60.000 phiếu xuất cũ ghi rõ mặt hàng, tuần, số lượng. Cần đoán số lượng tuần tới cho từng mặt hàng. Cách nào hợp nhất?',
    options: ['Hỏi chatbot “tuần tới bán bao nhiêu”', 'Viết luật riêng cho từng mặt hàng theo kinh nghiệm', 'Học máy trên dữ liệu của 60.000 phiếu', 'Hỏi ý kiến từng nhân viên kho'],
    answer: 2,
    explain: 'Đầu ra là con số, có nhiều dữ liệu cũ kèm kết quả. Nhớ so với cách đoán đơn giản “lấy bằng tuần trước” để biết mô hình có đáng công không.',
    wrong: ['Chatbot không biết 60.000 phiếu của bạn và không giỏi tính dự báo.', 'Hàng trăm mặt hàng thì viết và sửa luật không xuể.', null, 'Kinh nghiệm hữu ích để kiểm tra lại, nhưng không thay được số liệu.']
  },
  {
    lesson: 't1-b3', see: 'Ba vòng tròn lồng nhau',
    q: 'Đâu là ví dụ của AI nhưng không phải học máy?',
    options: ['Bộ lọc thư rác học từ thư bị báo cáo', 'Mạng nơ-ron nhận diện khuôn mặt', 'Mô hình đứng sau ChatGPT', 'Thuật toán tìm đường ngắn nhất'],
    answer: 3,
    explain: 'Tìm đường là bài toán kinh điển của AI, giải bằng thuật toán chứ không học từ dữ liệu.',
    wrong: ['Có chữ “học từ thư” thì là học máy.', 'Mạng nơ-ron là học sâu, nằm trong học máy.', 'Mô hình ngôn ngữ lớn nằm trong học sâu.', null]
  },
  {
    lesson: 't1-b3', see: 'Chọn luật, học máy, AI tạo sinh hay để người làm?',
    q: 'Thiết kế nào chắc chắn nhất cho việc nhận đơn qua tin nhắn viết tự do?',
    options: ['AI đọc tin, luật kiểm tra, người duyệt ca lạ', 'AI tạo sinh lấy thông tin rồi tự tạo đơn cho nhanh', 'Luật tìm từ khóa cho mọi kiểu tin', 'Mô hình học máy đoán xem khách muốn gì'],
    answer: 0,
    explain: 'Mỗi cách làm đúng phần nó giỏi: AI đọc câu chữ, luật kiểm tra chắc chắn, người lo trường hợp lạ.',
    wrong: [null, 'Một số điện thoại đọc sai sẽ đi thẳng vào đơn mà không ai biết.', 'Khách viết tắt, không dấu, sai chính tả thì từ khóa trượt hết.', 'Đoán không đủ, đơn hàng cần đúng từng món và từng con số.']
  },
  {
    lesson: 't1-b3', see: 'Ba kiểu học máy cơ bản',
    q: 'Robot tập đi bằng cách thử hàng nghìn lần, được cộng điểm mỗi khi không ngã. Đây là kiểu học nào?',
    options: ['Học có giám sát', 'Học tăng cường', 'Học không giám sát', 'Lập trình bằng luật'],
    answer: 1,
    explain: 'Thử, sai, nhận thưởng: không ai đưa đáp án “bước thế nào là đúng”, chỉ có điểm thưởng cho kết quả.',
    wrong: ['Có giám sát thì phải có đáp án đúng cho từng bước đi, ở đây chỉ có điểm thưởng.', null, 'Không giám sát là tìm cấu trúc trong dữ liệu, không có thưởng phạt.', 'Không ai viết sẵn cách đi cho robot.']
  },
  {
    lesson: 't1-b4', see: 'Năm chỗ hay nói quá trong tin về AI',
    q: '“AI dự đoán khách bỏ đi, đúng 95%.” Thực tế chỉ 5% khách bỏ đi. Vì sao con số này đáng ngờ?',
    options: ['Vì 95% là quá thấp', 'Vì khách thì không ai đoán được', 'Vì hệ thống dự đoán phải đúng 100% mới dùng được', 'Vì đoán “không ai bỏ đi” cũng đúng 95%'],
    answer: 3,
    explain: 'Một cách đoán lười, không tìm ra khách nào, cũng đạt đúng con số đó. Phải hỏi nó tìm được bao nhiêu trong 5% bỏ đi.',
    wrong: ['Cao hay thấp chưa biết được, vì chưa có gì để so.', 'Đoán được một phần, và như vậy đã có ích.', 'Không hệ thống nào đúng 100%, và cũng không cần.', null]
  },
  {
    lesson: 't1-b4', see: 'Những lầm tưởng phổ biến về AI',
    q: '“AI nhập được hóa đơn, vậy sẽ thay kế toán.” Lỗi lập luận nằm ở đâu?',
    options: ['AI hiện nay chưa nhập được hóa đơn cho chính xác', 'Lấy một nhiệm vụ để kết luận cho cả nghề', 'Kế toán không dùng máy tính', 'Không có lỗi gì'],
    answer: 1,
    explain: 'Nhập hóa đơn chỉ là một đầu việc. Còn đối chiếu, giải trình với cơ quan thuế, tư vấn, chịu trách nhiệm ký.',
    wrong: ['AI làm việc này khá tốt. Lỗi nằm ở bước suy ra.', null, 'Không đúng thực tế và không liên quan đến lập luận.', 'Hãy liệt kê thêm chín việc khác mà kế toán làm.']
  },
  {
    lesson: 't1-b4', see: 'AI hôm nay còn gặp khó ở đâu?',
    q: 'Hệ thống nhận diện sâu bệnh lúa học từ ảnh ở miền Tây, đem ra miền Bắc dùng thì kém hẳn. Nên làm gì trước?',
    options: ['Mua máy tính mạnh hơn', 'Chờ vài tuần cho hệ thống tự quen với ruộng mới', 'Thu ảnh có nhãn ở miền Bắc rồi đo lại', 'Chụp mỗi cây nhiều lần hơn'],
    answer: 2,
    explain: 'Giống lúa, ánh sáng, loại sâu khác với dữ liệu đã học. Phải có dữ liệu nơi mới để đo và để học.',
    wrong: ['Máy mạnh hơn chỉ cho ra cùng kết quả kém nhanh hơn.', 'Mô hình đã học xong thường không tự học khi đang dùng.', null, 'Nhiều ảnh cùng kiểu lạ thì vẫn lạ với nó.']
  },
  {
    lesson: 't1-b4', see: 'Tranh luận về AGI hiện nay (2025–2026)',
    q: 'Một hãng tuyên bố “AGI đến vào năm sau”. Câu hỏi nào hữu ích nhất?',
    options: ['Hãng hiểu AGI là gì, dựa vào bằng chứng nào?', 'Giá cổ phiếu của hãng hôm nay bao nhiêu?', 'AGI sẽ có hình dáng thế nào?', 'Nên học nghề gì bây giờ để khỏi bị AGI thay thế?'],
    answer: 0,
    explain: 'Nhiều bất đồng về AGI thực ra là bất đồng về định nghĩa. Chưa có định nghĩa thì chưa thể nói đúng hay sai.',
    wrong: [null, 'Biết hãng có lợi ích tài chính là đáng lưu ý, nhưng giá cổ phiếu không cho biết lời nói có căn cứ không.', 'AGI là năng lực, không phải hình dáng.', 'Bạn đang phản ứng với một tuyên bố chưa được kiểm chứng.']
  },
  {
    lesson: 't1-b2', see: 'Vì sao AI bùng nổ vào đúng lúc này?',
    q: 'Nhiều ý tưởng của học sâu có từ hàng chục năm trước. Vì sao đến khoảng 2012 mới bùng nổ?',
    options: ['Vì mãi đến lúc đó mới có người nghĩ ra mạng nơ-ron', 'Vì dữ liệu, chip và cách huấn luyện gặp nhau', 'Vì chính phủ các nước bắt buộc dùng', 'Vì máy tính bắt đầu có ý thức'],
    answer: 1,
    explain: 'Thiếu một trong ba thì chưa đủ: ý tưởng có sẵn nhưng thiếu dữ liệu và sức tính.',
    wrong: ['Perceptron đã có từ năm 1958.', null, 'Không có quy định nào như vậy.', 'Không có bằng chứng khoa học nào cho điều này.']
  },
  {
    lesson: 't1-b2', see: 'Dùng lịch sử để soi một lời hứa hôm nay',
    q: 'Bạn được chào bán phần mềm gồm 5.000 luật viết tay. Câu hỏi nào lấy thẳng từ bài học của hệ chuyên gia?',
    options: ['Giao diện có đẹp không?', 'Phần mềm được viết bằng ngôn ngữ lập trình nào?', 'Quy định đổi thì ai sửa, tốn bao nhiêu?', 'Có thắng được Kasparov không?'],
    answer: 2,
    explain: 'Chi phí sửa luật và sự giòn khi gặp cái lạ là hai điều đã kết thúc thời của hệ chuyên gia.',
    wrong: ['Hệ chuyên gia không chết vì giao diện.', 'Ngôn ngữ lập trình không giải quyết được chuyện bảo trì hàng nghìn luật.', null, 'Deep Blue là máy chơi cờ, không liên quan.']
  },
  {
    lesson: 't1-b2', see: 'Chuyển sang học từ dữ liệu: Deep Blue, ImageNet và AlphaGo',
    q: 'Kiến trúc nào, công bố năm 2017, làm nền cho hầu hết mô hình ngôn ngữ lớn ngày nay?',
    options: ['Hệ chuyên gia XCON', 'AlexNet', 'Deep Blue', 'Transformer'],
    answer: 3,
    explain: 'Bài báo “Attention Is All You Need” của nhóm nghiên cứu Google giới thiệu Transformer. Bạn sẽ tự tính một lượt attention ở chương về mô hình ngôn ngữ.',
    wrong: ['XCON là hệ thống luật của thập niên 1980.', 'AlexNet (2012) dành cho nhận dạng ảnh.', 'Deep Blue (1997) là máy chơi cờ vua.', null]
  }
];

// ================================================================
const WAYS = 'luật, học máy, AI tạo sinh, người';

export const project = {
  goal: 'Nhìn vào công việc thật của mình, quyết định việc nào giao cho AI, việc nào không, và bảo vệ được lựa chọn đó trước người khác.',
  why: 'Người mới thường đi từ công cụ: “ChatGPT làm được gì nhỉ?”. Người làm được việc đi từ việc của mình. Hai việc bạn chọn ở đây sẽ theo bạn qua dự án của [[t2]] và dự án cuối khóa.',
  steps: [
    { t: 'Chép ra 10 việc bạn thật sự đã làm', d: 'Mở lịch, hộp thư và tin nhắn của hai tuần vừa rồi. Viết bằng động từ cụ thể: “trả lời khách hỏi giá”, “gộp 3 file chấm công”. Đừng viết “quản lý”, “hỗ trợ”. Đang đi học thì lấy việc học và việc nhà.' },
    { t: 'Ước lượng thời gian và rủi ro', d: 'Số phút mỗi tuần. Rủi ro khi sai: <strong>1</strong> sửa được ngay, <strong>2</strong> mất thời gian hoặc mất mặt, <strong>3</strong> mất tiền, phạm luật hoặc hại người khác.' },
    { t: 'Chọn cách làm cho từng việc', d: `Một trong bốn: ${WAYS}. Dùng bảng ở [[t1-b3]]. Phải có ít nhất một việc bạn để cho người làm.` },
    { t: 'Chọn mức kiểm soát cho từng việc', d: 'Tự làm, xem một phần, duyệt từng việc, hay không giao. Dùng bảng ở [[t1-b5]].' },
    { t: 'Chọn 2 việc để thử với AI', d: 'Ưu tiên việc tốn nhiều phút, rủi ro 1 hoặc 2, xoay quanh câu chữ, và bạn có sẵn khoảng 10 ví dụ cũ để thử.' },
    { t: 'Trình bày trong 5 phút cho một người', d: 'Đồng nghiệp hoặc người nhà. Giải thích vì sao chọn hai việc đó, bằng lời thường. Họ nhắc lại được lý do của bạn thì bạn đã hiểu. Ghi lại câu hỏi khó nhất họ đặt ra.' }
  ],
  deliver: [
    {
      id: 'bang', label: 'Bảng 10 việc', rows: 13, min: 60,
      help: `Mỗi dòng một việc, năm phần cách nhau bằng dấu |: <strong>tên việc | phút mỗi tuần | rủi ro 1 đến 3 | cách làm | mức kiểm soát</strong>. Cách làm là một trong: ${WAYS}.`,
      placeholder: 'Trả lời khách hỏi giá | 300 | 2 | AI tạo sinh | duyệt từng việc\nTính lương từ bảng công | 120 | 3 | luật | duyệt từng việc\n...'
    },
    { id: 'thu', label: 'Hai việc sẽ thử với AI', rows: 9, min: 60, help: 'Với mỗi việc: đầu vào là gì, đầu ra là gì, thế nào là đạt (viết thành con số hoặc điều kiểm tra được), và bạn lấy 10 ví dụ cũ ở đâu.' },
    { id: 'khong', label: 'Một việc bạn quyết định không giao cho AI', rows: 4, min: 25, help: 'Việc gì, sai thì mất gì, và AI có thể giúp phần chuẩn bị nào không.' },
    { id: 'hoi', label: 'Câu hỏi khó nhất người nghe đặt ra, và câu trả lời của bạn', rows: 4, min: 20 }
  ],
  // Máy kiểm tra hình thức bảng; phần hợp lý hay không thì rubric bên dưới lo
  check(v) {
    const rows = parseRows(v.bang || '', r => /phút/i.test(r[1] || '') && !/\d/.test(r[1]));
    if (rows.length < 10) return `Bảng mới có ${rows.length} việc đọc được, cần đủ 10. Mỗi dòng một việc, các phần cách nhau bằng dấu |.`;
    const bad = rows.findIndex(r => r.length < 5 || !(parseNumber(String(r[1]).replace(/[^\d.,]/g, '')) > 0) || !/^[123]$/.test(r[2]));
    if (bad >= 0) return `Dòng ${bad + 1} (“${rows[bad][0]}”) chưa đúng dạng. Cần đủ 5 phần: phần thứ hai là số phút, phần thứ ba là rủi ro 1, 2 hoặc 3.`;
    const ways = rows.map(r => r[3].toLowerCase());
    const odd = ways.findIndex(w => !/luật|học máy|tạo sinh|người/.test(w));
    if (odd >= 0) return `Dòng ${odd + 1}: cách làm “${rows[odd][3]}” không nằm trong bốn lựa chọn (${WAYS}).`;
    if (!ways.some(w => /người/.test(w))) return 'Chưa có việc nào để người làm. Xem lại: trong 10 việc của bạn, việc nào cần quan hệ, thương lượng hoặc chịu trách nhiệm?';
    if (new Set(ways.map(w => w.match(/luật|học máy|tạo sinh|người/)[0])).size < 3) return 'Bảng mới dùng hai cách làm. Người có mỗi cái búa thì nhìn đâu cũng thấy đinh: xem lại việc nào chỉ cần một dòng luật hoặc một công thức bảng tính.';
    const risky = rows.findIndex(r => r[2] === '3' && /tự làm/i.test(r[4]) && !/người/i.test(r[3]));
    if (risky >= 0) return `Dòng ${risky + 1} (“${rows[risky][0]}”) có rủi ro 3 mà để máy tự làm. Nâng mức kiểm soát, hoặc xem lại điểm rủi ro.`;
    return '';
  },
  rubric: [
    { t: 'Việc được viết cụ thể', levels: ['Có việc ghi chung chung như “quản lý khách hàng”, người khác đọc không biết làm gì.', 'Cả 10 việc bắt đầu bằng động từ và người ngoài hiểu được.', 'Mỗi việc còn nêu được đầu vào và người nhận kết quả.'], fix: 'Viết lại theo mẫu: động từ + cái gì + cho ai. “Gửi báo giá cho khách lẻ”, không phải “báo giá”.' },
    { t: 'Cách làm hợp lý', levels: ['Gần như việc nào cũng ghi AI tạo sinh, hoặc không nói được vì sao chọn.', 'Mỗi lựa chọn giải thích được bằng một câu: có quy tắc rõ, có dữ liệu cũ, hay là việc câu chữ.', 'Có việc kết hợp hai cách, nói rõ phần nào do ai làm.'], fix: 'Với từng việc, trả lời: nói được quy tắc trong một câu không? Có kết quả cũ để học không?' },
    { t: 'Mức kiểm soát khớp với rủi ro', levels: ['Có việc rủi ro cao mà không ai kiểm tra, hoặc việc vô hại mà duyệt từng cái.', 'Rủi ro càng cao thì kiểm soát càng chặt, và biết ai là người duyệt.', 'Nêu được người duyệt sẽ đối chiếu với cái gì.'], fix: 'Tìm mọi việc rủi ro 3 và hỏi: ai nhìn thấy lỗi trước khi nó gây hại?' },
    { t: 'Hai việc thử đo được', levels: ['Tiêu chí đạt là “làm tốt”, “nhanh hơn”.', 'Tiêu chí đạt là con số hoặc điều kiểm tra được bằng có hoặc không, và đã có 10 ví dụ cũ.', 'Ngoài ra có vài ví dụ khó mà bạn biết trước là dễ sai.'], fix: 'Đổi “tóm tắt tốt” thành “đủ 3 quyết định, đúng tên người phụ trách, không quá 120 từ”.' },
    { t: 'Biết nói không', levels: ['Lý do không giao cho AI là “AI chưa đủ giỏi” mà không rõ mất gì khi sai.', 'Nêu được hậu quả cụ thể khi sai và vì sao cần người chịu trách nhiệm.', 'Chỉ ra thêm phần chuẩn bị mà AI vẫn giúp được.'], fix: 'Viết tiếp câu: “Nếu AI làm sai việc này thì...”, cho đến khi gặp một hậu quả có thật.' }
  ]
};
