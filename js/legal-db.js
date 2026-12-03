/**
 * LuậtSư AI Agent — Cơ Sở Dữ Liệu Pháp Luật & Trạng Thái Hệ Thống (Shared Store)
 * Dùng chung giữa Trang Thuyết Trình (index.html), Cổng Người Dùng (app.html) và Cổng Quản Trị (admin.html).
 */

const LEGAL_DOMAINS = [
  { id: 'all', name: 'Tất cả lĩnh vực', icon: '⚖️', color: '#38bdf8' },
  { id: 'laodong', name: 'Lao động', icon: '💼', color: '#38bdf8' },
  { id: 'dansu', name: 'Dân sự', icon: '📜', color: '#818cf8' },
  { id: 'datdai', name: 'Đất đai', icon: '🏠', color: '#10b981' },
  { id: 'honnhan', name: 'Hôn nhân & Gia đình', icon: '💍', color: '#f472b6' },
  { id: 'giaothong', name: 'Giao thông', icon: '🚦', color: '#fbbf24' },
  { id: 'doanhnghiep', name: 'Doanh nghiệp', icon: '🏢', color: '#60a5fa' },
  { id: 'hinhsu', name: 'Hình sự', icon: '🚨', color: '#f43f5e' },
  { id: 'thue', name: 'Thuế & BHXH', icon: '💳', color: '#2dd4bf' }
];

const DEFAULT_LEGAL_DOCS = [
  // 1. LAO ĐỘNG
  {
    id: 'LD-01',
    domain: 'laodong',
    lawName: 'Bộ luật Lao động 2019',
    docNumber: '45/2019/QH14',
    article: 'Điều 36 & Điều 41',
    title: 'Đơn phương chấm dứt hợp đồng lao động trái pháp luật & nghĩa vụ bồi thường',
    effectiveDate: '01/01/2021',
    status: 'active',
    keywords: ['đơn phương', 'chấm dứt', 'sa thải', 'đuổi việc', 'báo trước', 'bồi thường', 'hợp đồng lao động', 'trái pháp luật', 'lương', 'nghỉ việc'],
    summary: 'Người sử dụng lao động đơn phương chấm dứt HĐLĐ trái pháp luật phải nhận người lao động trở lại làm việc, trả lương những ngày không được làm việc và bồi thường ít nhất 02 tháng tiền lương.',
    content: 'Theo Điều 36 Bộ luật Lao động 2019, khi đơn phương chấm dứt HĐLĐ, người sử dụng lao động phải có căn cứ hợp pháp và báo trước ít nhất 45 ngày (HĐLĐ không xác định thời hạn), 30 ngày (HĐLĐ xác định thời hạn 12–36 tháng) hoặc 03 ngày làm việc (HĐLĐ dưới 12 tháng).\n\nTheo Điều 41, nếu đơn phương chấm dứt trái pháp luật, doanh nghiệp phải:\n1. Nhận người lao động trở lại làm việc theo HĐLĐ đã giao kết.\n2. Trả tiền lương, đóng BHXH, BHYT, BHTN trong những ngày người lao động không được làm việc.\n3. Trả thêm một khoản tiền ít nhất bằng 02 tháng tiền lương theo HĐLĐ.\n4. Nếu vi phạm thời hạn báo trước, phải trả thêm khoản tiền tương ứng với tiền lương những ngày không báo trước.\n5. Nếu người lao động không muốn tiếp tục làm việc, ngoài các khoản trên còn được trả trợ cấp thôi việc (Điều 46).',
    actionSteps: [
      'Thu thập đầy đủ chứng cứ: Hợp đồng lao động, quyết định chấm dứt/tin nhắn/email thông báo nghỉ việc, bảng lương.',
      'Gửi văn bản khiếu nại trực tiếp tới Ban Giám đốc/Phòng Nhân sự yêu cầu giải quyết theo Điều 41 BLLĐ 2019.',
      'Yêu cầu Hòa giải viên lao động cấp quận/huyện hòa giải (trong thời hiệu 06 tháng) hoặc khởi kiện ra Tòa án nhân dân có thẩm quyền (thời hiệu 01 năm).'
    ]
  },
  {
    id: 'LD-02',
    domain: 'laodong',
    lawName: 'Bộ luật Lao động 2019',
    docNumber: '45/2019/QH14',
    article: 'Điều 25 & Điều 27',
    title: 'Thời gian thử việc, tiền lương thử việc và kết thúc thử việc',
    effectiveDate: '01/01/2021',
    status: 'active',
    keywords: ['thử việc', 'lương thử việc', '85%', 'thời gian thử việc', 'hủy thử việc', 'nghỉ thử việc'],
    summary: 'Thời gian thử việc tối đa 60 ngày (trình độ cao đẳng trở lên), lương thử việc ít nhất bằng 85% mức lương chính thức; mỗi bên có quyền hủy bỏ không cần báo trước.',
    content: 'Điều 25 quy định thời gian thử việc chỉ áp dụng 01 lần đối với một công việc:\n- Không quá 180 ngày đối với công việc của người quản lý doanh nghiệp.\n- Không quá 60 ngày đối với công việc có chức danh nghề nghiệp cần trình độ chuyên môn, kỹ thuật từ cao đẳng trở lên.\n- Không quá 30 ngày đối với trình độ trung cấp, công nhân kỹ thuật, nhân viên nghiệp vụ.\n- Không quá 06 ngày làm việc đối với công việc khác.\n\nĐiều 26: Tiền lương thử việc do hai bên thỏa thuận nhưng ít nhất phải bằng 85% mức lương của công việc đó.\nĐiều 27: Trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc mà không cần báo trước và không phải bồi thường.',
    actionSteps: [
      'Kiểm tra hợp đồng thử việc xem thời hạn và mức lương có đạt tối thiểu 85% hay không.',
      'Nếu doanh nghiệp ép thử việc quá thời hạn hoặc trả thấp hơn 85%, yêu cầu điều chỉnh hoặc phản ánh tới Thanh tra Sở Lao động - TB&XH.'
    ]
  },
  {
    id: 'LD-03',
    domain: 'laodong',
    lawName: 'Bộ luật Lao động 2019',
    docNumber: '45/2019/QH14',
    article: 'Điều 98 & Điều 107',
    title: 'Tiền lương làm thêm giờ (OT), làm việc ban đêm và ngày lễ Tết',
    effectiveDate: '01/01/2021',
    status: 'active',
    keywords: ['làm thêm giờ', 'ot', 'tăng ca', 'lương tăng ca', 'ban đêm', 'ngày lễ', 'chủ nhật', '150%', '200%', '300%'],
    summary: 'Làm thêm giờ ngày thường hưởng ít nhất 150%, ngày nghỉ hằng tuần 200%, ngày lễ Tết 300% (chưa kể tiền lương ngày lễ đối với người hưởng lương ngày).',
    content: 'Theo Điều 98 Bộ luật Lao động 2019, người lao động làm thêm giờ được trả lương tính theo đơn giá tiền lương hoặc tiền lương thực trả:\n- Vào ngày thường: ít nhất bằng 150%.\n- Vào ngày nghỉ hằng tuần: ít nhất bằng 200%.\n- Vào ngày nghỉ lễ, tết, ngày nghỉ có hưởng lương: ít nhất bằng 300% chưa kể tiền lương ngày lễ, tết đối với người lao động hưởng lương ngày.\n- Làm việc vào ban đêm (22h–06h): trả thêm ít nhất 30% tiền lương tính theo đơn giá ngày làm việc bình thường; nếu làm thêm giờ vào ban đêm còn được trả thêm 20% tiền lương của công việc làm vào ban ngày.\n- Điều 107: Tổng số giờ làm thêm không quá 40 giờ/tháng và không quá 200 giờ/năm (một số ngành đặc thù tối đa 300 giờ/năm) và phải có sự đồng ý của người lao động.',
    actionSteps: [
      'Lưu giữ bảng chấm công, xác nhận tăng ca của quản lý và phiếu lương hằng tháng.',
      'Tính đối chiếu lại số giờ tăng ca theo hệ số 150% / 200% / 300% để đề nghị phòng Nhân sự chi trả bổ sung nếu thiếu.'
    ]
  },

  // 2. DÂN SỰ
  {
    id: 'DS-01',
    domain: 'dansu',
    lawName: 'Bộ luật Dân sự 2015',
    docNumber: '91/2015/QH13',
    article: 'Điều 328',
    title: 'Đặt cọc, phạt cọc và xử lý tiền đặt cọc khi vi phạm hợp đồng',
    effectiveDate: '01/01/2017',
    status: 'active',
    keywords: ['đặt cọc', 'phạt cọc', 'mất cọc', 'mua nhà', 'thuê nhà', 'hủy cọc', 'gấp đôi', 'trả lại cọc'],
    summary: 'Bên đặt cọc từ chối giao kết sẽ mất tài sản đặt cọc; bên nhận đặt cọc từ chối giao kết phải trả lại tài sản đặt cọc và một khoản tiền tương đương giá trị tài sản đặt cọc (trừ khi có thỏa thuận khác).',
    content: 'Điều 328 Bộ luật Dân sự 2015 quy định:\n1. Đặt cọc là việc một bên giao cho bên kia một khoản tiền hoặc tài sản có giá trị trong một thời hạn để bảo đảm giao kết hoặc thực hiện hợp đồng.\n2. Trường hợp hợp đồng được giao kết, thực hiện thì tài sản đặt cọc được trả lại cho bên đặt cọc hoặc được trừ để thực hiện nghĩa vụ trả tiền.\n- Nếu bên đặt cọc từ chối việc giao kết, thực hiện hợp đồng thì tài sản đặt cọc thuộc về bên nhận đặt cọc.\n- Nếu bên nhận đặt cọc từ chối việc giao kết, thực hiện hợp đồng thì phải trả cho bên đặt cọc tài sản đặt cọc và một khoản tiền tương đương giá trị tài sản đặt cọc (thường gọi là phạt cọc gấp đôi), trừ trường hợp có thỏa thuận khác.',
    actionSteps: [
      'Đọc kỹ điều khoản thỏa thuận về phạt cọc và trường hợp bất khả kháng trong giấy đặt cọc.',
      'Lập vi bằng hoặc gửi thông báo yêu cầu thực hiện hợp đồng đúng hạn để làm chứng cứ bên kia từ chối giao kết.',
      'Nếu không thương lượng được, nộp đơn khởi kiện tranh chấp hợp đồng đặt cọc tại Tòa án nhân dân nơi bị đơn cư trú.'
    ]
  },
  {
    id: 'DS-02',
    domain: 'dansu',
    lawName: 'Bộ luật Dân sự 2015',
    docNumber: '91/2015/QH13',
    article: 'Điều 468',
    title: 'Lãi suất trong hợp đồng vay tài sản & giới hạn 20%/năm',
    effectiveDate: '01/01/2017',
    status: 'active',
    keywords: ['vay tiền', 'lãi suất', 'cho vay', 'vay nặng lãi', '20%', 'nợ', 'trả nợ', 'hợp đồng vay'],
    summary: 'Lãi suất vay do các bên thỏa thuận nhưng không được vượt quá 20%/năm của khoản tiền vay; phần vượt quá không có hiệu lực.',
    content: 'Điều 468 Bộ luật Dân sự 2015:\n1. Lãi suất vay do các bên thỏa thuận. Trường hợp các bên có thỏa thuận về lãi suất thì lãi suất theo thỏa thuận không được vượt quá 20%/năm của khoản tiền vay, trừ trường hợp luật khác có liên quan quy định khác (như tổ chức tín dụng).\nTrường hợp lãi suất theo thỏa thuận vượt quá lãi suất giới hạn thì mức lãi suất vượt quá không có hiệu lực.\n2. Trường hợp các bên có thỏa thuận về việc trả lãi, nhưng không xác định rõ lãi suất và có tranh chấp thì lãi suất được xác định bằng 50% mức lãi suất giới hạn (tức 10%/năm).\nLưu ý: Nếu cho vay lãi suất gấp 05 lần mức tối đa (từ 100%/năm trở lên) và thu lợi bất chính từ 30 triệu đồng trở lên có thể bị truy cứu trách nhiệm hình sự về tội Cho vay lãi nặng theo Điều 201 Bộ luật Hình sự.',
    actionSteps: [
      'Lưu giữ giấy vay tiền, lịch sử chuyển khoản ngân hàng và tin nhắn xác nhận nợ/lãi suất.',
      'Nếu bị đòi lãi vượt 20%/năm, bạn chỉ có nghĩa vụ trả gốc và tối đa 20%/năm lãi hợp pháp.',
      'Trường hợp bị đe dọa, cưỡng ép bởi tín dụng đen, trình báo ngay Công an địa phương.'
    ]
  },
  {
    id: 'DS-03',
    domain: 'dansu',
    lawName: 'Bộ luật Dân sự 2015',
    docNumber: '91/2015/QH13',
    article: 'Điều 651 & Điều 644',
    title: 'Thừa kế theo pháp luật, hàng thừa kế và người thừa kế không phụ thuộc di chúc',
    effectiveDate: '01/01/2017',
    status: 'active',
    keywords: ['thừa kế', 'di chúc', 'chia tài sản', 'hàng thừa kế', 'con cái', 'cha mẹ', 'vợ chồng', 'không phụ thuộc di chúc'],
    summary: 'Hàng thừa kế thứ nhất gồm vợ/chồng, cha mẹ đẻ, cha mẹ nuôi, con đẻ, con nuôi. Con chưa thành niên, cha mẹ, vợ/chồng vẫn được hưởng ít nhất 2/3 suất theo pháp luật dù không có tên trong di chúc.',
    content: 'Điều 651 quy định hàng thừa kế thứ nhất gồm: vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết. Những người thừa kế cùng hàng được hưởng phần di sản bằng nhau.\n\nĐiều 644 quy định người thừa kế không phụ thuộc vào nội dung di chúc gồm: con chưa thành niên, cha, mẹ, vợ, chồng; con thành niên mà không có khả năng lao động. Những người này vẫn được hưởng phần di sản bằng 2/3 suất của một người thừa kế theo pháp luật nếu di sản được chia theo pháp luật, trong trường hợp họ không được người lập di chúc cho hưởng di sản hoặc chỉ cho hưởng ít hơn 2/3 suất đó.',
    actionSteps: [
      'Xác định rõ di sản để lại (tài sản riêng hay 1/2 khối tài sản chung vợ chồng) và kiểm tra tính hợp pháp của di chúc (nếu có).',
      'Thực hiện thủ tục khai nhận/phân chia di sản thừa kế tại tổ chức hành nghề công chứng nếu các bên đồng thuận.',
      'Nếu phát sinh tranh chấp, nộp đơn khởi kiện chia thừa kế tại Tòa án (thời hiệu 30 năm đối với bất động sản, 10 năm đối với động sản).'
    ]
  },

  // 3. ĐẤT ĐAI
  {
    id: 'DD-01',
    domain: 'datdai',
    lawName: 'Luật Đất đai 2024',
    docNumber: '31/2024/QH15',
    article: 'Điều 45 & Điều 27',
    title: 'Điều kiện chuyển nhượng, tặng cho quyền sử dụng đất (Sổ đỏ)',
    effectiveDate: '01/08/2024',
    status: 'active',
    keywords: ['đất đai', 'chuyển nhượng', 'mua bán đất', 'sổ đỏ', 'sang tên', 'tặng cho', 'điều kiện bán đất', 'tranh chấp đất'],
    summary: 'Để chuyển nhượng quyền sử dụng đất cần đủ 5 điều kiện: có Giấy chứng nhận (Sổ đỏ), đất không có tranh chấp, không bị kê biên, còn thời hạn sử dụng và không bị áp dụng biện pháp khẩn cấp tạm thời.',
    content: 'Theo Điều 45 Luật Đất đai 2024, người sử dụng đất được thực hiện quyền chuyển nhượng, tặng cho, thế chấp quyền sử dụng đất khi có đủ các điều kiện sau:\n1. Có Giấy chứng nhận quyền sử dụng đất (Sổ đỏ/Sổ hồng), trừ một số trường hợp thừa kế hoặc chuyển đổi đất nông nghiệp.\n2. Đất không có tranh chấp hoặc tranh chấp đã được giải quyết bởi cơ quan nhà nước có thẩm quyền.\n3. Quyền sử dụng đất không bị kê biên, áp dụng biện pháp khác để bảo đảm thi hành án.\n4. Trong thời hạn sử dụng đất.\n5. Quyền sử dụng đất không bị áp dụng biện pháp khẩn cấp tạm thời.\n\nHợp đồng chuyển nhượng quyền sử dụng đất phải được công chứng hoặc chứng thực và đăng ký biến động tại Văn phòng đăng ký đất đai trong thời hạn 30 ngày.',
    actionSteps: [
      'Kiểm tra thông tin quy hoạch và tình trạng ngăn chặn/tranh chấp tại Văn phòng đăng ký đất đai hoặc UBND xã/phường.',
      'Ký hợp đồng chuyển nhượng có công chứng/chứng thực tại Phòng/Văn phòng Công chứng.',
      'Kê khai thuế thu nhập cá nhân (2%), lệ phí trước bạ (0.5%) và nộp hồ sơ đăng ký biến động sang tên trong 30 ngày.'
    ]
  },
  {
    id: 'DD-02',
    domain: 'datdai',
    lawName: 'Luật Đất đai 2024',
    docNumber: '31/2024/QH15',
    article: 'Điều 138',
    title: 'Cấp Giấy chứng nhận (Sổ đỏ) lần đầu cho đất sử dụng ổn định không có giấy tờ',
    effectiveDate: '01/08/2024',
    status: 'active',
    keywords: ['làm sổ đỏ', 'không có giấy tờ', 'cấp sổ đỏ', 'đất không giấy tờ', 'trước 2014', 'sử dụng ổn định'],
    summary: 'Luật Đất đai 2024 mở rộng mốc thời gian xem xét cấp Sổ đỏ cho hộ gia đình, cá nhân sử dụng đất ổn định không có giấy tờ trước ngày 01/07/2014 nếu không vi phạm pháp luật đất đai và không tranh chấp.',
    content: 'Theo Điều 138 Luật Đất đai 2024, hộ gia đình, cá nhân đang sử dụng đất ổn định mà không có giấy tờ về quyền sử dụng đất, không vi phạm pháp luật về đất đai, không thuộc trường hợp đất giao trái thẩm quyền, được UBND cấp xã xác nhận không có tranh chấp thì được xem xét cấp Giấy chứng nhận theo 3 mốc thời gian:\n- Sử dụng trước ngày 18/12/1980.\n- Sử dụng từ ngày 18/12/1980 đến trước ngày 15/10/1993.\n- Sử dụng từ ngày 15/10/1993 đến trước ngày 01/07/2014 (mở rộng thêm 10 năm so với Luật Đất đai 2013).',
    actionSteps: [
      'Chuẩn bị hồ sơ chứng minh quá trình sử dụng đất ổn định (biên lai nộp thuế đất, hộ khẩu, hóa đơn điện nước, xác nhận khu dân cư).',
      'Nộp đơn đăng ký cấp Giấy chứng nhận lần đầu tại UBND cấp xã hoặc Bộ phận Một cửa UBND cấp huyện.'
    ]
  },

  // 4. HÔN NHÂN & GIA ĐÌNH
  {
    id: 'HN-01',
    domain: 'honnhan',
    lawName: 'Luật Hôn nhân và Gia đình 2014',
    docNumber: '52/2014/QH13',
    article: 'Điều 51, 56 & Điều 59',
    title: 'Thủ tục ly hôn thuận tình, đơn phương và nguyên tắc chia tài sản chung',
    effectiveDate: '01/01/2015',
    status: 'active',
    keywords: ['ly hôn', 'đơn phương', 'thuận tình', 'chia tài sản', 'tài sản chung', 'tài sản riêng', 'vợ chồng', 'mang thai'],
    summary: 'Tài sản chung vợ chồng về nguyên tắc chia đôi có tính đến công sức đóng góp và lỗi của mỗi bên. Chồng không có quyền yêu cầu ly hôn khi vợ đang có thai, sinh con hoặc nuôi con dưới 12 tháng tuổi.',
    content: '1. Quyền yêu cầu ly hôn (Điều 51): Vợ, chồng hoặc cả hai người có quyền yêu cầu Tòa án giải quyết ly hôn. Riêng chồng không có quyền yêu cầu ly hôn trong trường hợp vợ đang có thai, sinh con hoặc đang nuôi con dưới 12 tháng tuổi.\n2. Ly hôn đơn phương (Điều 56): Tòa án cho ly hôn nếu có căn cứ về việc vợ, chồng có hành vi bạo lực gia đình hoặc vi phạm nghiêm trọng quyền, nghĩa vụ làm hôn nhân lâm vào tình trạng trầm trọng.\n3. Chia tài sản (Điều 59): Tài sản chung của vợ chồng được chia đôi nhưng có tính đến các yếu tố: hoàn cảnh gia đình, công sức đóng góp tạo lập tài sản (lao động trong gia đình được coi như lao động có thu nhập), bảo vệ lợi ích chính đáng của mỗi bên và lỗi của mỗi bên trong vi phạm quyền, nghĩa vụ vợ chồng.',
    actionSteps: [
      'Chuẩn bị hồ sơ: Đơn xin ly hôn, Giấy đăng ký kết hôn bản chính, CCCD, Giấy khai sinh con, giấy tờ chứng minh tài sản chung/riêng.',
      'Nộp hồ sơ tại Tòa án nhân dân cấp quận/huyện nơi cư trú của bị đơn (ly hôn đơn phương) hoặc một trong hai bên (thuận tình).'
    ]
  },
  {
    id: 'HN-02',
    domain: 'honnhan',
    lawName: 'Luật Hôn nhân và Gia đình 2014',
    docNumber: '52/2014/QH13',
    article: 'Điều 81 & Điều 82',
    title: 'Quyền trực tiếp nuôi con sau ly hôn và nghĩa vụ cấp dưỡng',
    effectiveDate: '01/01/2015',
    status: 'active',
    keywords: ['nuôi con', 'quyền nuôi con', 'con dưới 36 tháng', 'cấp dưỡng', 'con trên 7 tuổi', 'ly hôn'],
    summary: 'Con dưới 36 tháng tuổi được giao cho mẹ trực tiếp nuôi (trừ khi mẹ không đủ điều kiện); con từ đủ 07 tuổi trở lên phải xem xét nguyện vọng của con; người không trực tiếp nuôi con có nghĩa vụ cấp dưỡng.',
    content: 'Theo Điều 81 Luật Hôn nhân và Gia đình 2014:\n- Vợ, chồng thỏa thuận về người trực tiếp nuôi con; nếu không thỏa thuận được thì Tòa án quyết định giao con cho một bên trực tiếp nuôi căn cứ vào quyền lợi về mọi mặt của con.\n- Nếu con từ đủ 07 tuổi trở lên thì phải xem xét nguyện vọng của con.\n- Con dưới 36 tháng tuổi được giao cho mẹ trực tiếp nuôi, trừ trường hợp người mẹ không đủ điều kiện để trực tiếp trông nom, chăm sóc, nuôi dưỡng, giáo dục con.\n- Điều 82: Cha, mẹ không trực tiếp nuôi con có nghĩa vụ cấp dưỡng cho con và có quyền, nghĩa vụ thăm nom con mà không ai được cản trở.',
    actionSteps: [
      'Thu thập tài liệu chứng minh điều kiện nuôi con tốt hơn: thu nhập ổn định, chỗ ở hợp pháp, thời gian chăm sóc, môi trường giáo dục.',
      'Yêu cầu Tòa án ghi nhận mức cấp dưỡng cụ thể trong bản án/quyết định ly hôn để làm căn cứ thi hành án nếu bên kia trốn tránh.'
    ]
  },

  // 5. GIAO THÔNG
  {
    id: 'GT-01',
    domain: 'giaothong',
    lawName: 'Nghị định 168/2024/NĐ-CP & Luật TTATGTĐB 2024',
    docNumber: '168/2024/NĐ-CP',
    article: 'Điều 6 & Điều 7',
    title: 'Mức phạt vượt đèn đỏ và trừ điểm Giấy phép lái xe từ năm 2025',
    effectiveDate: '01/01/2025',
    status: 'active',
    keywords: ['vượt đèn đỏ', 'đèn đỏ', 'nghị định 168', 'trừ điểm', 'gplx', 'bằng lái', 'phạt giao thông', 'ô tô', 'xe máy'],
    summary: 'Từ 01/01/2025 theo Nghị định 168/2024/NĐ-CP: Vượt đèn đỏ ô tô phạt 18–20 triệu đồng (trừ 04 điểm GPLX); xe máy phạt 4–6 triệu đồng (trừ 04 điểm GPLX).',
    content: 'Nghị định 168/2024/NĐ-CP (hiệu lực từ 01/01/2025) quy định mức phạt hành vi không chấp hành hiệu lệnh của đèn tín hiệu giao thông (vượt đèn đỏ):\n1. Đối với người điều khiển xe ô tô (Điều 6):\n- Phạt tiền từ 18.000.000 đồng đến 20.000.000 đồng.\n- Trừ 04 điểm Giấy phép lái xe.\n- Nếu gây tai nạn giao thông: phạt 20–22 triệu đồng và trừ 10 điểm GPLX.\n2. Đối với người điều khiển xe mô tô, xe gắn máy (Điều 7):\n- Phạt tiền từ 4.000.000 đồng đến 6.000.000 đồng.\n- Trừ 04 điểm Giấy phép lái xe.\n- Nếu gây tai nạn giao thông: phạt 10–14 triệu đồng và trừ 10 điểm GPLX.',
    actionSteps: [
      'Kiểm tra biên bản vi phạm hoặc tra cứu phạt nguội trên cổng thông tin Cục CSGT (csgt.vn) / ứng dụng VNeTraffic.',
      'Nộp phạt trực tuyến qua Cổng Dịch vụ công Quốc gia trong thời hạn quy định để tránh bị tính tiền chậm nộp 0.05%/ngày.',
      'Nếu bị trừ hết 12 điểm GPLX, không được lái xe và phải kiểm tra kiến thức pháp luật sau ít nhất 06 tháng để phục hồi điểm.'
    ]
  },
  {
    id: 'GT-02',
    domain: 'giaothong',
    lawName: 'Nghị định 168/2024/NĐ-CP & Luật TTATGTĐB 2024',
    docNumber: '168/2024/NĐ-CP',
    article: 'Điều 6 & Điều 7 (Nồng độ cồn)',
    title: 'Mức xử phạt vi phạm nồng độ cồn đối với ô tô và xe máy',
    effectiveDate: '01/01/2025',
    status: 'active',
    keywords: ['nồng độ cồn', 'uống rượu bia', 'thổi cồn', 'tước bằng', 'phạt cồn', 'bia rượu', 'lái xe'],
    summary: 'Tuyệt đối cấm có nồng độ cồn khi lái xe. Ô tô phạt từ 6–40 triệu đồng (trừ điểm hoặc tước GPLX đến 24 tháng); xe máy phạt từ 2–10 triệu đồng.',
    content: 'Theo Nghị định 168/2024/NĐ-CP:\n1. Xe ô tô:\n- Mức 1 (chưa vượt quá 50mg/100ml máu hoặc 0,25mg/1L khí thở): phạt 6–8 triệu đồng, trừ 04 điểm GPLX.\n- Mức 2 (vượt 50–80mg/100ml máu hoặc 0,25–0,4mg/1L khí thở): phạt 18–20 triệu đồng, trừ 10 điểm GPLX.\n- Mức 3 (vượt quá 80mg/100ml máu hoặc 0,4mg/1L khí thở): phạt 30–40 triệu đồng, tước quyền sử dụng GPLX 22–24 tháng.\n2. Xe máy:\n- Mức 1: phạt 2–3 triệu đồng, trừ 04 điểm GPLX.\n- Mức 2: phạt 6–8 triệu đồng, trừ 10 điểm GPLX.\n- Mức 3: phạt 8–10 triệu đồng, tước GPLX 22–24 tháng.',
    actionSteps: [
      'Chấp hành yêu cầu đo nồng độ cồn của CSGT (hành vi không chấp hành bị phạt ở khung cao nhất).',
      'Kiểm tra niêm phong ống thổi và biên bản ghi nhận chỉ số đo thực tế trước khi ký.'
    ]
  },

  // 6. DOANH NGHIỆP
  {
    id: 'DN-01',
    domain: 'doanhnghiep',
    lawName: 'Luật Doanh nghiệp 2020',
    docNumber: '59/2020/QH14',
    article: 'Điều 17, 21 & Điều 47',
    title: 'Thủ tục thành lập Công ty TNHH & thời hạn góp vốn điều lệ 90 ngày',
    effectiveDate: '01/01/2021',
    status: 'active',
    keywords: ['thành lập công ty', 'công ty tnhh', 'vốn điều lệ', 'góp vốn', '90 ngày', 'đăng ký kinh doanh', 'doanh nghiệp'],
    summary: 'Hồ sơ đăng ký doanh nghiệp nộp qua Cổng thông tin quốc gia (3 ngày làm việc). Thành viên/chủ sở hữu phải góp đủ vốn điều lệ trong vòng 90 ngày kể từ ngày cấp Giấy chứng nhận ĐKDN.',
    content: 'Theo Luật Doanh nghiệp 2020:\n1. Hồ sơ thành lập Công ty TNHH gồm: Giấy đề nghị đăng ký doanh nghiệp, Điều lệ công ty, Danh sách thành viên (nếu từ 2 thành viên trở lên), bản sao CCCD/hộ chiếu của thành viên và người đại diện theo pháp luật.\n2. Thời hạn giải quyết: 03 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ tại Phòng Đăng ký kinh doanh (Sở Kế hoạch và Đầu tư).\n3. Thời hạn góp vốn (Điều 47 & Điều 75): Chủ sở hữu/thành viên phải góp đủ và đúng loại tài sản đã cam kết trong thời hạn 90 ngày kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp. Nếu không góp đủ, phải đăng ký điều chỉnh giảm vốn điều lệ trong 30 ngày.',
    actionSteps: [
      'Tra cứu tên doanh nghiệp và ngành nghề kinh doanh trên dangkykinhdoanh.gov.vn.',
      'Nộp hồ sơ trực tuyến qua Cổng thông tin quốc gia về đăng ký doanh nghiệp.',
      'Sau khi có giấy phép: khắc dấu, mở tài khoản ngân hàng công ty, mua chữ ký số, nộp tờ khai lệ phí môn bài (miễn năm đầu) và góp đủ vốn trong 90 ngày.'
    ]
  },

  // 7. HÌNH SỰ
  {
    id: 'HS-01',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017)',
    docNumber: '100/2015/QH13',
    article: 'Điều 174',
    title: 'Tội lừa đảo chiếm đoạt tài sản (bao gồm lừa đảo qua mạng)',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['lừa đảo', 'chiếm đoạt', 'lừa đảo qua mạng', 'chuyển khoản nhầm', 'bị lừa', 'tố giác', 'hình sự', '2 triệu'],
    summary: 'Dùng thủ đoạn gian dối chiếm đoạt tài sản từ 2.000.000 đồng trở lên (hoặc dưới 2 triệu nhưng đã bị xử phạt/có tiền án) bị truy cứu trách nhiệm hình sự, khung hình phạt lên tới tù chung thân.',
    content: 'Điều 174 Bộ luật Hình sự 2015 quy định người nào bằng thủ đoạn gian dối chiếm đoạt tài sản của người khác trị giá từ 2.000.000 đồng đến dưới 50.000.000 đồng (hoặc dưới 2 triệu đồng trong các trường hợp tăng nặng như đã bị xử phạt hành chính, gây ảnh hưởng xấu an ninh trật tự...) thì bị phạt cải tạo không giam giữ đến 03 năm hoặc phạt tù từ 06 tháng đến 03 năm.\n- Chiếm đoạt từ 50 triệu đến dưới 200 triệu đồng: phạt tù từ 02 đến 07 năm.\n- Chiếm đoạt từ 200 triệu đến dưới 500 triệu đồng: phạt tù từ 07 đến 15 năm.\n- Chiếm đoạt từ 500 triệu đồng trở lên: phạt tù từ 12 đến 20 năm hoặc tù chung thân.',
    actionSteps: [
      'Chụp màn hình toàn bộ tin nhắn, số điện thoại, số tài khoản ngân hàng, sao kê giao dịch chuyển tiền ngay lập tức.',
      'Liên hệ ngân hàng yêu cầu hỗ trợ tra soát giao dịch (nếu vừa chuyển).',
      'Làm Đơn tố giác tội phạm nộp trực tiếp tại Cơ quan Cảnh sát điều tra Công an quận/huyện nơi cư trú hoặc nơi xảy ra hành vi.'
    ]
  },
  {
    id: 'HS-02',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017)',
    docNumber: '100/2015/QH13',
    article: 'Điều 155 & Điều 156',
    title: 'Tội làm nhục người khác và Tội vu khống trên mạng xã hội',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['vu khống', 'làm nhục', 'bôi nhọ', 'mạng xã hội', 'facebook', 'xúc phạm danh dự', 'bịa đặt'],
    summary: 'Hành vi xúc phạm nghiêm trọng nhân phẩm, danh dự hoặc bịa đặt thông tin sai sự thật trên mạng xã hội có thể bị phạt hành chính (10–20 triệu) hoặc truy cứu hình sự phạt tù đến 05–07 năm.',
    content: '1. Xử phạt hành chính (Điều 101 Nghị định 15/2020/NĐ-CP): Cung cấp, chia sẻ thông tin giả mạo, sai sự thật, xuyên tạc, vu khống, xúc phạm uy tín cơ quan, danh dự cá nhân trên mạng xã hội bị phạt tiền từ 10–20 triệu đồng (tổ chức) hoặc 5–10 triệu đồng (cá nhân).\n2. Trách nhiệm hình sự:\n- Điều 155 (Tội làm nhục người khác): Xúc phạm nghiêm trọng nhân phẩm, danh dự; nếu sử dụng mạng máy tính, mạng viễn thông có thể bị phạt tù từ 03 tháng đến 02 năm.\n- Điều 156 (Tội vu khống): Bịa đặt hoặc loan truyền điều biết rõ là sai sự thật nhằm xúc phạm nghiêm trọng nhân phẩm, danh dự hoặc tố cáo sai sự thật; khung hình phạt từ phạt tiền đến phạt tù 07 năm.',
    actionSteps: [
      'Lập Vi bằng tại Văn phòng Thừa phát lại để ghi nhận bài đăng, bình luận, đường link (URL) trước khi đối tượng xóa.',
      'Gửi đơn tố giác tới Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (PA05) hoặc Công an địa phương.',
      'Có thể đồng thời khởi kiện dân sự yêu cầu xin lỗi công khai và bồi thường thiệt hại danh dự (Điều 592 BLDS 2015).'
    ]
  },

  // 8. THUẾ & BHXH
  {
    id: 'TH-01',
    domain: 'thue',
    lawName: 'Luật Thuế Thu nhập cá nhân & Nghị quyết 954/2020/UBTVQH14',
    docNumber: '954/2020/UBTVQH14',
    article: 'Mức giảm trừ gia cảnh & Biểu thuế lũy tiến',
    title: 'Cách tính thuế thu nhập cá nhân (TNCN) và giảm trừ người phụ thuộc',
    effectiveDate: '01/07/2020',
    status: 'active',
    keywords: ['thuế tncn', 'thuế thu nhập cá nhân', 'giảm trừ gia cảnh', 'người phụ thuộc', '11 triệu', '4.4 triệu', 'quyết toán thuế'],
    summary: 'Mức giảm trừ bản thân là 11 triệu đồng/tháng và mỗi người phụ thuộc là 4,4 triệu đồng/tháng. Phần thu nhập tính thuế áp dụng biểu thuế lũy tiến từng phần 7 bậc (5% – 35%).',
    content: 'Theo Nghị quyết 954/2020/UBTVQH14:\n- Mức giảm trừ đối với đối tượng nộp thuế: 11 triệu đồng/tháng (132 triệu đồng/năm).\n- Mức giảm trừ đối với mỗi người phụ thuộc: 4,4 triệu đồng/tháng.\n- Công thức: Thu nhập tính thuế = Thu nhập chịu thuế - Các khoản bảo hiểm bắt buộc (10,5%) - Giảm trừ gia cảnh.\n- Biểu thuế lũy tiến 7 bậc: Đến 5 triệu (5%); 5–10 triệu (10%); 10–18 triệu (15%); 18–32 triệu (20%); 32–52 triệu (25%); 52–80 triệu (30%); trên 80 triệu (35%).\n- Người có thu nhập từ 02 nơi trở lên hoặc có số thuế nộp thừa muốn hoàn thuế cần tự quyết toán thuế TNCN qua ứng dụng eTax Mobile chậm nhất ngày 30/04 hằng năm.',
    actionSteps: [
      'Đăng ký mã số thuế cho người phụ thuộc (con nhỏ, cha mẹ hết tuổi lao động không có thu nhập quá 1 triệu/tháng).',
      'Cài đặt ứng dụng eTax Mobile của Tổng cục Thuế để tra cứu thu nhập và làm thủ tục hoàn thuế TNCN trực tuyến.'
    ]
  },
  {
    id: 'TH-02',
    domain: 'thue',
    lawName: 'Luật Bảo hiểm xã hội 2024',
    docNumber: '41/2024/QH15',
    article: 'Điều 64 & Điều 70',
    title: 'Điều kiện hưởng lương hưu (giảm còn 15 năm đóng) và rút BHXH một lần',
    effectiveDate: '01/07/2025',
    status: 'active',
    keywords: ['bhxh', 'bảo hiểm xã hội', 'rút bhxh 1 lần', 'lương hưu', '15 năm', 'thai sản', 'thất nghiệp'],
    summary: 'Từ 01/07/2025 theo Luật BHXH 2024: chỉ cần đóng đủ 15 năm BHXH và đủ tuổi nghỉ hưu là được hưởng lương hưu; người tham gia trước 01/07/2025 sau 12 tháng nghỉ việc vẫn được xem xét rút BHXH một lần.',
    content: 'Luật Bảo hiểm xã hội 2024 (hiệu lực từ 01/07/2025) có nhiều điểm mới quan trọng:\n1. Giảm thời gian đóng BHXH tối thiểu để hưởng lương hưu từ 20 năm xuống còn 15 năm (Điều 64).\n2. Về rút BHXH một lần (Điều 70):\n- Người lao động có thời gian đóng BHXH trước ngày 01/07/2025, sau 12 tháng không thuộc đối tượng tham gia BHXH bắt buộc, không tham gia BHXH tự nguyện và có thời gian đóng dưới 20 năm thì vẫn được rút BHXH một lần nếu có đề nghị.\n- Người bắt đầu tham gia BHXH từ ngày 01/07/2025 trở đi không được rút BHXH một lần, trừ các trường hợp đặc biệt (đủ tuổi nghỉ hưu nhưng chưa đủ 15 năm đóng, ra nước ngoài định cư, mắc bệnh hiểm nghèo...).',
    actionSteps: [
      'Cài đặt ứng dụng VssID để kiểm tra chính xác quá trình đóng BHXH, BHYT, BHTN của bản thân.',
      'Chốt sổ BHXH ngay khi nghỉ việc và nộp hồ sơ hưởng Trợ cấp thất nghiệp trong vòng 03 tháng kể từ ngày chấm dứt HĐLĐ.'
    ]
  }
];

const DEFAULT_AGENT_CONFIG = {
  agentName: 'LuậtSư AI Agent v2.4',
  modelMode: 'builtin', // 'builtin' | 'gemini'
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
  topK: 3,
  minScore: 0.15,
  temperature: 0.2,
  strictCitationMode: true,
  tools: {
    search_legal_db: true,
    verify_citation: true,
    action_planner: true,
    guardrails_audit: true
  },
  systemPrompt:
    'Bạn là LuậtSư AI Agent — Trợ lý tư vấn pháp luật Việt Nam sử dụng kiến trúc Multi-Agent + Hybrid RAG. Luôn phân loại lĩnh vực, truy xuất đúng điều khoản văn bản quy phạm pháp luật còn hiệu lực, trích dẫn rõ Số hiệu văn bản và Điều luật, trình bày trung lập và kèm khuyến cáo pháp lý chuẩn mực.'
};

const DEFAULT_ADMIN_USERS = [
  { id: 'USR-001', name: 'Đỗ Lâm Hoàng Chu', email: 'admin@luatsu-agent.vn', role: 'Quản trị viên', queries: 142, status: 'active', lastActive: 'Vừa xong' },
  { id: 'USR-002', name: 'LS. Nguyễn Minh Tuấn', email: 'tuan.ls@luatsu-agent.vn', role: 'Luật sư kiểm duyệt', queries: 89, status: 'active', lastActive: '15 phút trước' },
  { id: 'USR-003', name: 'Trần Thị Mai Anh', email: 'maianh@gmail.com', role: 'Người dùng', queries: 27, status: 'active', lastActive: '1 giờ trước' },
  { id: 'USR-004', name: 'Lê Quốc Bảo', email: 'quocbao.dev@gmail.com', role: 'Người dùng', queries: 14, status: 'active', lastActive: 'Hôm qua' },
  { id: 'USR-005', name: 'Phạm Văn Hùng', email: 'hungpv99@gmail.com', role: 'Người dùng', queries: 5, status: 'locked', lastActive: '3 ngày trước' }
];

const DEFAULT_AUDIT_LOGS = [
  {
    id: 'LOG-1001',
    timestamp: '2026-12-03 16:45',
    user: 'Trần Thị Mai Anh',
    domain: 'laodong',
    query: 'Công ty đơn phương chấm dứt hợp đồng lao động không báo trước thì tôi được bồi thường bao nhiêu?',
    citations: ['Bộ luật Lao động 2019 — Điều 36 & Điều 41'],
    confidence: 97,
    latencyMs: 680,
    flagged: false,
    resolved: true
  },
  {
    id: 'LOG-1002',
    timestamp: '2026-12-03 16:12',
    user: 'Lê Quốc Bảo',
    domain: 'giaothong',
    query: 'Từ năm 2025 xe máy vượt đèn đỏ bị phạt bao nhiêu tiền và trừ mấy điểm bằng lái?',
    citations: ['Nghị định 168/2024/NĐ-CP — Điều 6 & Điều 7'],
    confidence: 99,
    latencyMs: 540,
    flagged: false,
    resolved: true
  },
  {
    id: 'LOG-1003',
    timestamp: '2026-12-03 15:30',
    user: 'Người dùng khách',
    domain: 'dansu',
    query: 'Tôi đặt cọc mua nhà 100 triệu nhưng chủ nhà đổi ý không bán nữa thì có được phạt cọc gấp đôi không?',
    citations: ['Bộ luật Dân sự 2015 — Điều 328'],
    confidence: 96,
    latencyMs: 610,
    flagged: true,
    flagReason: 'Cần luật sư kiểm duyệt thêm trường hợp hợp đồng đặt cọc viết tay không công chứng.',
    resolved: false
  },
  {
    id: 'LOG-1004',
    timestamp: '2026-12-03 14:18',
    user: 'Trần Thị Mai Anh',
    domain: 'honnhan',
    query: 'Vợ đang nuôi con nhỏ 8 tháng tuổi thì chồng có quyền nộp đơn ly hôn đơn phương không?',
    citations: ['Luật Hôn nhân và Gia đình 2014 — Điều 51, 56 & Điều 59'],
    confidence: 98,
    latencyMs: 590,
    flagged: false,
    resolved: true
  },
  {
    id: 'LOG-1005',
    timestamp: '2026-12-03 13:05',
    user: 'Lê Quốc Bảo',
    domain: 'datdai',
    query: 'Đất sử dụng ổn định trước năm 2014 không có giấy tờ có được cấp Sổ đỏ theo Luật Đất đai 2024 không?',
    citations: ['Luật Đất đai 2024 — Điều 138'],
    confidence: 95,
    latencyMs: 720,
    flagged: false,
    resolved: true
  }
];

const STORAGE_KEYS = {
  DOCS: 'luatsu_agent_docs_v1',
  CONFIG: 'luatsu_agent_config_v1',
  LOGS: 'luatsu_agent_logs_v1',
  USERS: 'luatsu_agent_users_v1',
  CHATS: 'luatsu_agent_chats_v1'
};

const LegalStore = {
  getDocs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DOCS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(DEFAULT_LEGAL_DOCS));
    return [...DEFAULT_LEGAL_DOCS];
  },

  saveDocs(docs) {
    localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(docs));
  },

  getConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (raw) return { ...DEFAULT_AGENT_CONFIG, ...JSON.parse(raw) };
    } catch (e) {}
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(DEFAULT_AGENT_CONFIG));
    return { ...DEFAULT_AGENT_CONFIG };
  },

  saveConfig(cfg) {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(cfg));
  },

  getLogs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(DEFAULT_AUDIT_LOGS));
    return [...DEFAULT_AUDIT_LOGS];
  },

  addLog(entry) {
    const logs = this.getLogs();
    logs.unshift(entry);
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs.slice(0, 100)));
    return entry;
  },

  saveLogs(logs) {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
  },

  flagLogById(logId, reason) {
    const logs = this.getLogs();
    const target = logs.find(l => l.id === logId);
    if (target) {
      target.flagged = true;
      target.resolved = false;
      target.flagReason = reason || 'Người dùng đánh dấu cần kiểm duyệt lại độ chính xác.';
      this.saveLogs(logs);
    }
  },

  getUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_ADMIN_USERS));
    return [...DEFAULT_ADMIN_USERS];
  },

  saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  getChats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CHATS);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  },

  saveChats(chats) {
    localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
  },

  resetAll() {
    localStorage.removeItem(STORAGE_KEYS.DOCS);
    localStorage.removeItem(STORAGE_KEYS.CONFIG);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.CHATS);
  },

  getDomainInfo(domainId) {
    return LEGAL_DOMAINS.find(d => d.id === domainId) || LEGAL_DOMAINS[0];
  }
};
