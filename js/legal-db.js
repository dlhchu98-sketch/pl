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
    article: 'Điều 25, 26 & Điều 27',
    title: 'Thời gian thử việc, tiền lương thử việc và kết thúc thử việc',
    effectiveDate: '01/01/2021',
    status: 'active',
    keywords: ['thử việc', 'lương thử việc', '85%', 'thời gian thử việc', 'hủy thử việc', 'nghỉ thử việc'],
    summary: 'Thời gian thử việc tối đa 60 ngày (trình độ cao đẳng trở lên), lương thử việc ít nhất bằng 85% mức lương chính thức; mỗi bên có quyền hủy bỏ không cần báo trước.',
    content: 'Điều 25 quy định thời gian thử việc chỉ áp dụng 01 lần đối với một công việc: tối đa 180 ngày (người quản lý doanh nghiệp), 60 ngày (cao đẳng trở lên), 30 ngày (trung cấp/công nhân kỹ thuật), 06 ngày làm việc (công việc khác).\nĐiều 26: Tiền lương thử việc ít nhất bằng 85% mức lương chính thức.\nĐiều 27: Trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc mà không cần báo trước và không phải bồi thường.',
    actionSteps: [
      'Kiểm tra hợp đồng thử việc xem thời hạn và mức lương có đạt tối thiểu 85% hay không.',
      'Nếu doanh nghiệp vi phạm, yêu cầu điều chỉnh hoặc phản ánh tới Thanh tra Sở Lao động - TB&XH.'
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
    content: 'Theo Điều 98 Bộ luật Lao động 2019: làm thêm giờ ngày thường ít nhất 150%, ngày nghỉ hằng tuần ít nhất 200%, ngày nghỉ lễ/tết ít nhất 300%. Làm việc ban đêm (22h–06h) được trả thêm ít nhất 30%; làm thêm giờ ban đêm trả thêm 20% tiền lương công việc ban ngày. Tổng giờ làm thêm không quá 40 giờ/tháng và 200 giờ/năm (một số ngành đặc thù tối đa 300 giờ/năm).',
    actionSteps: [
      'Lưu giữ bảng chấm công, xác nhận tăng ca và phiếu lương hằng tháng.',
      'Đối chiếu số giờ tăng ca theo hệ số 150%/200%/300% để yêu cầu chi trả đầy đủ.'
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
    content: 'Điều 328 Bộ luật Dân sự 2015: Nếu bên đặt cọc từ chối việc giao kết, thực hiện hợp đồng thì tài sản đặt cọc thuộc về bên nhận đặt cọc. Nếu bên nhận đặt cọc từ chối thì phải trả lại tài sản đặt cọc và một khoản tiền tương đương giá trị tài sản đặt cọc (phạt cọc gấp đôi), trừ trường hợp có thỏa thuận khác.',
    actionSteps: [
      'Đọc kỹ điều khoản thỏa thuận về phạt cọc và bất khả kháng trong giấy đặt cọc.',
      'Lập vi bằng hoặc gửi thông báo yêu cầu thực hiện hợp đồng đúng hạn để làm chứng cứ.',
      'Khởi kiện tranh chấp hợp đồng đặt cọc tại Tòa án nhân dân nơi bị đơn cư trú nếu không thỏa thuận được.'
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
    summary: 'Lãi suất vay dân sự không được vượt quá 20%/năm của khoản tiền vay; phần vượt quá không có hiệu lực. Cho vay từ 100%/năm trở lên thu lợi từ 30 triệu có thể bị xử lý hình sự (Điều 201 BLHS).',
    content: 'Điều 468 BLDS 2015 quy định lãi suất theo thỏa thuận không vượt quá 20%/năm (trừ tổ chức tín dụng). Nếu có thỏa thuận trả lãi nhưng không rõ mức lãi và có tranh chấp thì áp dụng 10%/năm. Nếu cho vay gấp 05 lần mức tối đa (≥ 100%/năm) thu lợi bất chính từ 30 triệu đồng trở lên bị truy cứu Tội cho vay lãi nặng (Điều 201 BLHS 2015).',
    actionSteps: [
      'Lưu giữ giấy vay tiền, sao kê chuyển khoản và tin nhắn xác nhận.',
      'Trình báo ngay Công an nếu bị tín dụng đen đe dọa, cưỡng ép.'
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
    keywords: ['thừa kế', 'di chúc', 'chia tài sản', 'hàng thừa kế', 'con cái', 'cha mẹ', 'vợ chồng'],
    summary: 'Hàng thừa kế thứ nhất gồm vợ/chồng, cha mẹ đẻ/nuôi, con đẻ/nuôi. Con chưa thành niên, cha mẹ, vợ/chồng vẫn hưởng ít nhất 2/3 suất theo pháp luật dù không có tên trong di chúc.',
    content: 'Điều 651 BLDS 2015 quy định hàng thừa kế thứ nhất được hưởng phần di sản bằng nhau. Điều 644 quy định người thừa kế không phụ thuộc nội dung di chúc (con chưa thành niên, cha, mẹ, vợ, chồng, con thành niên mất khả năng lao động) vẫn hưởng tối thiểu 2/3 một suất thừa kế theo pháp luật.',
    actionSteps: [
      'Xác định khối di sản riêng/chung và kiểm tra tính hợp pháp của di chúc.',
      'Thực hiện khai nhận di sản tại tổ chức công chứng hoặc khởi kiện chia thừa kế tại Tòa án.'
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
    keywords: ['đất đai', 'chuyển nhượng', 'mua bán đất', 'sổ đỏ', 'sang tên', 'tặng cho', 'tranh chấp đất'],
    summary: 'Cần đủ 5 điều kiện: có Sổ đỏ, không tranh chấp, không bị kê biên, còn thời hạn sử dụng và không bị áp dụng biện pháp khẩn cấp tạm thời.',
    content: 'Theo Điều 45 Luật Đất đai 2024, chuyển nhượng quyền sử dụng đất cần có Giấy chứng nhận, đất không tranh chấp, không kê biên, trong thời hạn sử dụng và không bị áp dụng biện pháp khẩn cấp tạm thời. Hợp đồng phải công chứng/chứng thực và đăng ký biến động trong 30 ngày.',
    actionSteps: [
      'Kiểm tra quy hoạch và tình trạng tranh chấp tại Văn phòng đăng ký đất đai.',
      'Công chứng hợp đồng, nộp thuế TNCN (2%), lệ phí trước bạ (0.5%) và sang tên trong 30 ngày.'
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
    summary: 'Mở rộng mốc xem xét cấp Sổ đỏ cho đất sử dụng ổn định không có giấy tờ trước ngày 01/07/2014 nếu không vi phạm pháp luật đất đai và không tranh chấp.',
    content: 'Điều 138 Luật Đất đai 2024 xem xét cấp Giấy chứng nhận cho hộ gia đình, cá nhân sử dụng đất ổn định không có giấy tờ theo 3 mốc: trước 18/12/1980; từ 18/12/1980 đến trước 15/10/1993; và từ 15/10/1993 đến trước 01/07/2014.',
    actionSteps: [
      'Chuẩn bị giấy tờ chứng minh quá trình sử dụng ổn định (thuế đất, hộ khẩu, hóa đơn điện nước).',
      'Nộp hồ sơ đăng ký cấp Sổ đỏ lần đầu tại UBND cấp xã hoặc Bộ phận Một cửa cấp huyện.'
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
    keywords: ['ly hôn', 'đơn phương', 'thuận tình', 'chia tài sản', 'tài sản chung', 'vợ chồng', 'mang thai'],
    summary: 'Tài sản chung chia đôi có xét công sức đóng góp và lỗi mỗi bên. Chồng không có quyền yêu cầu ly hôn khi vợ đang mang thai, sinh con hoặc nuôi con dưới 12 tháng tuổi.',
    content: 'Điều 51: Chồng không có quyền yêu cầu ly hôn khi vợ đang có thai, sinh con hoặc đang nuôi con dưới 12 tháng tuổi. Điều 59: Tài sản chung chia đôi có tính đến hoàn cảnh gia đình, công sức đóng góp (lao động nội trợ được tính như lao động có thu nhập) và lỗi của mỗi bên.',
    actionSteps: [
      'Chuẩn bị Đơn xin ly hôn, Giấy đăng ký kết hôn bản chính, CCCD, Giấy khai sinh con, giấy tờ tài sản.',
      'Nộp tại TAND quận/huyện nơi bị đơn cư trú (đơn phương) hoặc nơi một bên cư trú (thuận tình).'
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
    keywords: ['nuôi con', 'quyền nuôi con', 'con dưới 36 tháng', 'cấp dưỡng', 'con trên 7 tuổi'],
    summary: 'Con dưới 36 tháng tuổi giao cho mẹ trực tiếp nuôi (trừ khi mẹ không đủ điều kiện); con từ đủ 07 tuổi trở lên xem xét nguyện vọng của con; bên không nuôi con có nghĩa vụ cấp dưỡng.',
    content: 'Điều 81 & 82 Luật HN&GĐ 2014: Con dưới 36 tháng giao mẹ trực tiếp nuôi; con từ đủ 07 tuổi xem xét nguyện vọng của con. Người không trực tiếp nuôi con phải cấp dưỡng và có quyền thăm nom không ai được cản trở.',
    actionSteps: [
      'Chứng minh điều kiện nuôi con tốt nhất (thu nhập, chỗ ở, thời gian chăm sóc).',
      'Yêu cầu ghi rõ mức cấp dưỡng cụ thể trong bản án/quyết định ly hôn.'
    ]
  },

  // 5. GIAO THÔNG
  {
    id: 'GT-01',
    domain: 'giaothong',
    lawName: 'Nghị định 168/2024/NĐ-CP',
    docNumber: '168/2024/NĐ-CP',
    article: 'Điều 6 & Điều 7',
    title: 'Mức phạt vượt đèn đỏ và trừ điểm Giấy phép lái xe từ năm 2025',
    effectiveDate: '01/01/2025',
    status: 'active',
    keywords: ['vượt đèn đỏ', 'đèn đỏ', 'nghị định 168', 'trừ điểm', 'gplx', 'bằng lái', 'phạt giao thông', 'ô tô', 'xe máy'],
    summary: 'Từ 01/01/2025: Vượt đèn đỏ ô tô phạt 18–20 triệu (trừ 04 điểm GPLX); xe máy phạt 4–6 triệu (trừ 04 điểm GPLX).',
    content: 'Nghị định 168/2024/NĐ-CP (từ 01/01/2025): Ô tô vượt đèn đỏ phạt 18–20 triệu đồng, trừ 04 điểm GPLX (gây tai nạn phạt 20–22 triệu, trừ 10 điểm). Xe máy vượt đèn đỏ phạt 4–6 triệu đồng, trừ 04 điểm GPLX (gây tai nạn phạt 10–14 triệu, trừ 10 điểm).',
    actionSteps: [
      'Tra cứu phạt nguội trên csgt.vn hoặc ứng dụng VNeTraffic.',
      'Nộp phạt trực tuyến qua Cổng Dịch vụ công Quốc gia đúng hạn.'
    ]
  },
  {
    id: 'GT-02',
    domain: 'giaothong',
    lawName: 'Nghị định 168/2024/NĐ-CP',
    docNumber: '168/2024/NĐ-CP',
    article: 'Điều 6 & Điều 7 (Nồng độ cồn)',
    title: 'Mức xử phạt vi phạm nồng độ cồn đối với ô tô và xe máy',
    effectiveDate: '01/01/2025',
    status: 'active',
    keywords: ['nồng độ cồn', 'uống rượu bia', 'thổi cồn', 'tước bằng', 'phạt cồn', 'bia rượu', 'lái xe'],
    summary: 'Cấm tuyệt đối nồng độ cồn khi lái xe. Ô tô phạt 6–40 triệu đồng (trừ điểm hoặc tước GPLX 22–24 tháng); xe máy phạt 2–10 triệu đồng.',
    content: 'Nghị định 168/2024/NĐ-CP: Ô tô mức 1 (6–8 triệu, trừ 4 điểm), mức 2 (18–20 triệu, trừ 10 điểm), mức 3 (30–40 triệu, tước GPLX 22–24 tháng). Xe máy mức 1 (2–3 triệu, trừ 4 điểm), mức 2 (6–8 triệu, trừ 10 điểm), mức 3 (8–10 triệu, tước GPLX 22–24 tháng).',
    actionSteps: [
      'Chấp hành đo nồng độ cồn của CSGT và kiểm tra niêm phong ống thổi trước khi đo.'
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
    summary: 'Giải quyết đăng ký doanh nghiệp trong 03 ngày làm việc qua mạng; phải góp đủ vốn điều lệ trong 90 ngày kể từ ngày cấp Giấy chứng nhận ĐKDN.',
    content: 'Luật Doanh nghiệp 2020: Hồ sơ gồm Giấy đề nghị ĐKDN, Điều lệ công ty, Danh sách thành viên, bản sao CCCD. Giải quyết trong 03 ngày làm việc. Thành viên/chủ sở hữu phải góp đủ vốn trong 90 ngày (Điều 47 & 75).',
    actionSteps: [
      'Tra cứu tên doanh nghiệp và nộp hồ sơ trực tuyến trên dangkykinhdoanh.gov.vn.',
      'Khắc dấu, mở tài khoản ngân hàng công ty, mua chữ ký số và góp đủ vốn trong 90 ngày.'
    ]
  },

  // 7. HÌNH SỰ (MỞ RỘNG ĐẦY ĐỦ: GIẾT NGƯỜI, CƯỚP, NGƯỜI DƯỚI 18 TUỔI / LÊ VĂN LUYỆN, THƯƠNG TÍCH, TRỘM CẮP, LỪA ĐẢO, VU KHỐNG, MA TÚY, ĐÁNH BẠC)
  {
    id: 'HS-00',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017) & BLHS 1999',
    docNumber: '100/2015/QH13',
    article: 'Điều 123, Điều 168, Điều 91 & Điều 101',
    title: 'Tội giết người, Cướp tài sản & Mức hình phạt tối đa đối với người dưới 18 tuổi (Điển hình: Vụ án Lê Văn Luyện)',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['lê văn luyện', 'giết người', 'cướp tài sản', 'dưới 18 tuổi', 'vị thành niên', 'tử hình', 'chung thân', '18 năm tù', 'tiệm vàng', 'án mạng', 'sát hại'],
    summary: 'Tội giết người (Điều 123 BLHS 2015) có khung hình phạt từ 12–20 năm, tù chung thân hoặc tử hình. Tuy nhiên, với người dưới 18 tuổi phạm tội (như vụ án Lê Văn Luyện), pháp luật KHÔNG áp dụng tù chung thân hay tử hình — mức phạt tối đa là 18 năm tù.',
    content: '1. Về tội danh & khung hình phạt thông thường (BLHS 2015, sửa đổi 2017):\n- Tội giết người (Điều 123): Phạt tù từ 12–20 năm, tù chung thân hoặc tử hình nếu thuộc các tình tiết định khung tăng nặng (giết 02 người trở lên, giết người dưới 16 tuổi, có tính chất côn đồ, để thực hiện hoặc che giấu tội phạm khác...).\n- Tội cướp tài sản (Điều 168): Dùng vũ lực hoặc đe dọa dùng vũ lực ngay tức khắc chiếm đoạt tài sản, khung cao nhất lên tới tù chung thân.\n\n2. Phân tích pháp lý vụ án Lê Văn Luyện:\n- Tại thời điểm gây án tại tiệm vàng Ngọc Bích (24/08/2011), Lê Văn Luyện chưa đủ 18 tuổi (17 tuổi 10 tháng 6 ngày).\n- Bị cáo bị xét xử theo Bộ luật Hình sự 1999 (sửa đổi 2009) về 3 tội: Giết người (Điều 93), Cướp tài sản (Điều 133) và Lạm dụng tín nhiệm chiếm đoạt tài sản (Điều 140) — tương ứng với Điều 123, Điều 168 và Điều 175 BLHS 2015 hiện hành.\n- Theo nguyên tắc nhân đạo đối với người chưa thành niên phạm tội (Điều 69 & Điều 74 BLHS 1999; nay là Điều 91 & Điều 101 BLHS 2015): KHÔNG áp dụng hình phạt tù chung thân hoặc tử hình đối với người dưới 18 tuổi phạm tội. Mức phạt tù có thời hạn cao nhất đối với người từ đủ 16 đến dưới 18 tuổi khi phạm nhiều tội (kể cả giết nhiều người) là KHÔNG QUÁ 18 NĂM TÙ.\n- Do đó, dù phạm nhiều tội đặc biệt nghiêm trọng, tổng hợp hình phạt của Lê Văn Luyện là 18 năm tù giam và bồi thường dân sự cho gia đình bị hại.',
    actionSteps: [
      'Phân biệt rõ độ tuổi chịu trách nhiệm hình sự tại thời điểm thực hiện hành vi phạm tội (từ đủ 14–dưới 16 tuổi, từ đủ 16–dưới 18 tuổi, và từ đủ 18 tuổi trở lên).',
      'Đối chiếu thêm trách nhiệm bồi thường thiệt hại về tính mạng, sức khỏe, tài sản theo Bộ luật Dân sự 2015 (Điều 591).'
    ]
  },
  {
    id: 'HS-01',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017)',
    docNumber: '100/2015/QH13',
    article: 'Điều 174',
    title: 'Tội lừa đảo chiếm đoạt tài sản (bao gồm lừa đảo qua mạng)',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['lừa đảo', 'chiếm đoạt', 'lừa đảo qua mạng', 'chuyển khoản nhầm', 'bị lừa', 'tố giác', '2 triệu'],
    summary: 'Dùng thủ đoạn gian dối chiếm đoạt tài sản từ 2.000.000 đồng trở lên bị truy cứu trách nhiệm hình sự, khung hình phạt lên tới tù chung thân.',
    content: 'Điều 174 BLHS 2015: Chiếm đoạt từ 2 triệu đến dưới 50 triệu đồng phạt cải tạo không giam giữ đến 3 năm hoặc phạt tù 6 tháng–3 năm; từ 50–dưới 200 triệu: 2–7 năm; từ 200–dưới 500 triệu: 7–15 năm; từ 500 triệu trở lên: 12–20 năm hoặc tù chung thân.',
    actionSteps: [
      'Chụp màn hình toàn bộ tin nhắn, số tài khoản, sao kê giao dịch.',
      'Trình báo và nộp Đơn tố giác tội phạm tại Cơ quan CSĐT Công an quận/huyện.'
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
    summary: 'Xúc phạm nghiêm trọng danh dự hoặc bịa đặt trên mạng xã hội có thể bị phạt hành chính (5–20 triệu) hoặc truy cứu hình sự phạt tù đến 05–07 năm.',
    content: 'Phạt hành chính theo Điều 101 Nghị định 15/2020/NĐ-CP (5–10 triệu cá nhân, 10–20 triệu tổ chức). Nếu nghiêm trọng bị xử lý hình sự theo Điều 155 (Làm nhục người khác, đến 2 năm tù khi dùng mạng máy tính) hoặc Điều 156 (Vu khống, lên đến 7 năm tù).',
    actionSteps: [
      'Lập Vi bằng tại Thừa phát lại để lưu giữ chứng cứ bài đăng/bình luận.',
      'Gửi đơn tố giác đến Công an hoặc khởi kiện dân sự đòi bồi thường danh dự (Điều 592 BLDS).'
    ]
  },
  {
    id: 'HS-03',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017)',
    docNumber: '100/2015/QH13',
    article: 'Điều 134',
    title: 'Tội cố ý gây thương tích hoặc gây tổn hại cho sức khỏe của người khác',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['đánh nhau', 'gây thương tích', 'cố ý gây thương tích', 'hành hung', '11%', 'giám định thương tật', 'hung khí'],
    summary: 'Gây thương tích từ 11% trở lên (hoặc dưới 11% nhưng dùng hung khí nguy hiểm, có tính chất côn đồ, với trẻ em/phụ nữ có thai...) bị truy cứu hình sự với mức phạt lên tới tù chung thân.',
    content: 'Điều 134 BLHS 2015: Cố ý gây thương tích tỷ lệ tổn thương cơ thể từ 11% đến 30%, hoặc dưới 11% nhưng thuộc trường hợp dùng vũ khí/hung khí nguy hiểm, có tính chất côn đồ, phạm tội với người dưới 16 tuổi/phụ nữ đang có thai... thì bị phạt cải tạo không giam giữ đến 3 năm hoặc phạt tù từ 6 tháng đến 3 năm. Khung tăng nặng cao nhất (làm chết 2 người trở lên) đến 20 năm hoặc tù chung thân.',
    actionSteps: [
      'Đi cấp cứu, lưu giữ toàn bộ hồ sơ bệnh án và hóa đơn viện phí.',
      'Trình báo Công an địa phương và yêu cầu trưng cầu giám định tỷ lệ tổn thương cơ thể.'
    ]
  },
  {
    id: 'HS-04',
    domain: 'hinhsu',
    lawName: 'Bộ luật Hình sự 2015 (sửa đổi 2017)',
    docNumber: '100/2015/QH13',
    article: 'Điều 173',
    title: 'Tội trộm cắp tài sản',
    effectiveDate: '01/01/2018',
    status: 'active',
    keywords: ['trộm cắp', 'ăn trộm', 'mất xe', 'lấy trộm', 'trộm tiền'],
    summary: 'Trộm cắp tài sản trị giá từ 2.000.000 đồng trở lên (hoặc dưới 2 triệu nhưng đã bị xử phạt/có tiền án) bị truy cứu hình sự, mức phạt tối đa 20 năm tù.',
    content: 'Điều 173 BLHS 2015: Trộm cắp tài sản từ 2 triệu đến dưới 50 triệu đồng phạt cải tạo không giam giữ đến 3 năm hoặc tù 6 tháng–3 năm; từ 50–dưới 200 triệu: 2–7 năm; từ 200–dưới 500 triệu: 7–15 năm; từ 500 triệu trở lên: 12–20 năm tù.',
    actionSteps: [
      'Giữ nguyên hiện trường, trích xuất camera an ninh và trình báo Công an phường/xã ngay lập tức.'
    ]
  },

  // 8. THUẾ & BHXH
  {
    id: 'TH-01',
    domain: 'thue',
    lawName: 'Luật Thuế Thu nhập cá nhân & Nghị quyết 954/2020/UBTVQH14',
    docNumber: '954/2020/UBTVQH14',
    article: 'Giảm trừ gia cảnh & Biểu thuế lũy tiến',
    title: 'Cách tính thuế thu nhập cá nhân (TNCN) và giảm trừ người phụ thuộc',
    effectiveDate: '01/07/2020',
    status: 'active',
    keywords: ['thuế tncn', 'thuế thu nhập cá nhân', 'giảm trừ gia cảnh', 'người phụ thuộc', '11 triệu', '4.4 triệu', 'quyết toán thuế'],
    summary: 'Giảm trừ bản thân 11 triệu đồng/tháng và mỗi người phụ thuộc 4,4 triệu đồng/tháng. Phần thu nhập tính thuế áp dụng biểu thuế lũy tiến 7 bậc (5% – 35%).',
    content: 'Nghị quyết 954/2020/UBTVQH14: Giảm trừ bản thân 11 triệu/tháng, người phụ thuộc 4,4 triệu/tháng. Thu nhập tính thuế = Thu nhập chịu thuế - Bảo hiểm bắt buộc (10,5%) - Giảm trừ gia cảnh. Áp dụng biểu thuế 7 bậc từ 5% đến 35%.',
    actionSteps: [
      'Đăng ký người phụ thuộc và dùng eTax Mobile để tra cứu/hoàn thuế TNCN trước 30/04 hằng năm.'
    ]
  },
  {
    id: 'TH-02',
    domain: 'thue',
    lawName: 'Luật Bảo hiểm xã hội 2024',
    docNumber: '41/2024/QH15',
    article: 'Điều 64 & Điều 70',
    title: 'Điều kiện hưởng lương hưu (15 năm đóng) và rút BHXH một lần',
    effectiveDate: '01/07/2025',
    status: 'active',
    keywords: ['bhxh', 'bảo hiểm xã hội', 'rút bhxh 1 lần', 'lương hưu', '15 năm', 'thai sản', 'thất nghiệp'],
    summary: 'Từ 01/07/2025: đóng đủ 15 năm BHXH và đủ tuổi nghỉ hưu là được hưởng lương hưu; người tham gia trước 01/07/2025 sau 12 tháng nghỉ việc vẫn được xem xét rút BHXH một lần.',
    content: 'Luật BHXH 2024 (từ 01/07/2025): Giảm điều kiện đóng BHXH tối thiểu hưởng lương hưu từ 20 năm xuống 15 năm (Điều 64). Người tham gia trước 01/07/2025 sau 12 tháng không đóng BHXH và đóng dưới 20 năm vẫn được rút 1 lần nếu đề nghị (Điều 70).',
    actionSteps: [
      'Kiểm tra quá trình đóng BHXH trên ứng dụng VssID và chốt sổ kịp thời khi nghỉ việc.'
    ]
  }
];

const DEFAULT_AGENT_CONFIG = {
  agentName: 'LuậtSư AI',
  modelMode: 'ai_free', // 'ai_free' (ChatGPT-like LLM + RAG) | 'gemini' | 'builtin'
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
  topK: 3,
  minScore: 0.15,
  temperature: 0.3,
  strictCitationMode: true,
  tools: {
    search_legal_db: true,
    verify_citation: true,
    action_planner: true,
    guardrails_audit: true
  },
  systemPrompt:
    'Bạn là LuậtSư AI — Trợ lý pháp luật Việt Nam thông minh, giao tiếp tự nhiên, sắc sảo và tận tâm giống ChatGPT. Khi người dùng hỏi bất kỳ tình huống, vụ án (như vụ án Lê Văn Luyện, tranh chấp đất đai, hình sự, dân sự, lao động, giao thông...) hay câu hỏi pháp lý nào: hãy trả lời trực tiếp, rõ ràng, đúng trọng tâm bằng tiếng Việt có cấu trúc Markdown đẹp (in đậm ý chính, gạch đầu dòng dễ đọc), nêu rõ Bộ luật/Nghị định/Điều khoản áp dụng, phân tích nguyên nhân & mức xử phạt/quyền lợi cụ thể, và gợi ý hướng xử lý thực tế. KHÔNG hiển thị log kỹ thuật hay luồng xử lý nội bộ cho người dùng.'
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
    domain: 'hinhsu',
    query: 'Vụ án Lê Văn Luyện giết người sẽ bị xử phạt theo luật nào?',
    citations: ['BLHS 1999 & BLHS 2015 — Điều 123, 168, 91, 101'],
    confidence: 98,
    latencyMs: 620,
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
    domain: 'laodong',
    query: 'Công ty đơn phương chấm dứt hợp đồng lao động không báo trước thì tôi được bồi thường bao nhiêu?',
    citations: ['Bộ luật Lao động 2019 — Điều 36 & Điều 41'],
    confidence: 97,
    latencyMs: 590,
    flagged: false,
    resolved: true
  }
];

const STORAGE_KEYS = {
  DOCS: 'luatsu_agent_docs_v2',
  CONFIG: 'luatsu_agent_config_v2',
  LOGS: 'luatsu_agent_logs_v2',
  USERS: 'luatsu_agent_users_v2',
  CHATS: 'luatsu_agent_chats_v2'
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
