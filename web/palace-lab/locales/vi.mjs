import viStars from '../../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/vi-VN/star.js'
import twStars from '../../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

const source = { date: '2024-02-29', offset: 7, longitude: 106.6297, latitude: 10.8231,
  gender: 'female', midnight: true, solar: false }
const vi = viStars.default ?? viStars
const tw = twStars.default ?? twStars
const stars = Object.fromEntries(Object.keys(tw).map((k) => [tw[k], vi[k]]))
const names = {
  命宮: 'Mệnh', 兄弟: 'Huynh Đệ', 夫妻: 'Phu Thê', 子女: 'Tử Tức', 財帛: 'Tài Bạch', 疾厄: 'Tật Ách',
  遷移: 'Thiên Di', 僕役: 'Nô Bộc', 官祿: 'Quan Lộc', 田宅: 'Điền Trạch', 福德: 'Phúc Đức', 父母: 'Phụ Mẫu',
}
const notation = {
  廟: 'Miếu 廟', 旺: 'Vượng 旺', 得: 'Đắc 得', 利: 'Lợi 利', 平: 'Bình 平', 不: 'Bất 不', 陷: 'Hãm 陷',
  水二局: 'Thủy nhị cục 水二局', 木三局: 'Mộc tam cục 木三局', 金四局: 'Kim tứ cục 金四局',
  土五局: 'Thổ ngũ cục 土五局', 火六局: 'Hỏa lục cục 火六局',
}
const type = (k) => 'Hóa ' + ({ 祿: 'Lộc', 權: 'Quyền', 科: 'Khoa', 忌: 'Kỵ' })[k]
const palace = (p) => names[p.name]
const starName = (n) => stars[n] || n

export default {
  lang: 'vi', name: 'Tiếng Việt',
  notation: {
    palace, full: (p) => 'Cung ' + palace(p), script: (n) => notation[n] || n, phrase: starName,
    star: (n) => starName(n) + ' ' + n, type, original: true,
    change: (t) => starName(t.star) + ' ' + type(t.type), separator: ' và ',
  },
  region: {
    sample: { id: 'VN-HCM', zone: 'Asia/Ho_Chi_Minh', a: { ...source, time: '23:22' }, b: { ...source, time: '23:37' } },
    option: 'TP.HCM · 15 phút', start: 'Thử ví dụ TP.HCM', back: 'Về FPX-018',
    question: 'Ở TP.HCM, chênh 15 phút có làm cung Mệnh đổi chỗ?',
    answer: 'Ngày 29/02/2024, giả sử có hai mốc giờ ở TP.HCM (106,6297° Đông, 10,8231° Bắc). Chọn nữ, giờ dân dụng (Asia/Ho_Chi_Minh, UTC+07:00), đổi ngày lúc 00:00. A là 23:22, B là 23:37. Cả hai đều thuộc giờ Tý. Mệnh an tại Dần, Thân cư Mệnh. Cung Mệnh vô chính diệu nên cả hai lá số đều mượn Thiên Cơ và Thái Âm từ cung Thiên Di tại địa chi Thân (申). Dấu Thân trên lá số chỉ cung an Thân, còn 申 là tên một địa chi.',
  },
  topic: {
    rollover: 'Đổi ngày', solar: 'Giờ mặt trời', fold: 'Giờ lặp', hour: 'Đổi giờ',
    minutes: 'Sau 15 phút', latitude: 'Vĩ độ', longitude: 'Kinh độ', morning: '09:37 · Thiên Di',
  },
  title: 'Lập lá số Tử Vi và tra cứu 12 cung',
  description: 'Lập lá số Tử Vi Đẩu Số ngay trong trình duyệt. Chọn một cung để đối chiếu cung xung chiếu, hai cung tam hợp, sao mượn và vị trí của Tứ Hóa.',
  language: 'Ngôn ngữ', skip: 'Đến lá số', h1: '12 cung trên lá số Tử Vi',
  enter: 'Lập lá số', edit: 'Sửa dữ liệu', offline: 'Lưu ngoại tuyến',
  offlineNote: 'Tệp lưu về sẽ mở bằng ví dụ giả lập. Dữ liệu bạn nhập không được đưa vào tệp.',
  example: 'Ví dụ', examples: 'Ví dụ giả lập', own: 'Lá số của bạn', other: 'Chọn lá số A hoặc B',
  clear: 'Xóa dữ liệu và về ví dụ đầu tiên', chart: 'Mười hai cung', mapHelp: 'Chọn cung bạn muốn xem.',
  lead: (home, from, empty) => empty
    ? `${home} mượn chính tinh từ cung ${from.slice(5)}. Chọn một cung để xem các sao an ở đâu.`
    : `${home} có chính tinh tọa thủ. Chọn cung khác để đối chiếu.`,
  explain: (home, from, stars, empty) => empty
    ? `${home} vô chính diệu. Khi luận cung này, ta mượn ${stars} từ cung ${from.slice(5)} ở vị trí xung chiếu.`
    : `${home} có ${stars} tọa thủ. Phần luận dùng chính tinh ngay tại cung này.`,
  base: 'Bản cung', opposite: 'Đối cung', trine: 'Tam hợp', trines: 'Tam hợp',
  body: 'Cung Thân', life: 'Cung Mệnh', bodyMark: 'Thân', empty: 'Vô chính diệu', emptyShort: 'Vô chính diệu',
  seat: 'Tọa thủ', borrow: 'Mượn sao', principal: 'Chính tinh', group: ['Chính tinh', 'Phụ tinh', 'Tạp diệu'],
  none: 'Không có', change: 'Tứ Hóa', star: 'Sao', light: 'Độ sáng', place: 'Cung',
  four: 'Tam phương tứ chính', inspect: 'Xem các sao', details: 'Thiết lập', rule: 'Quy tắc luận',
  source: 'Nơi an chính tinh', trace: 'Xem trường gốc', compare: 'So sánh A và B', side: 'Lá số',
  noJS: 'Trang đang hiển thị lá số giả lập FPX-018 B. Bật JavaScript để chọn cung khác hoặc lập lá số.',
  data: 'Thông tin lập lá số', date: 'Ngày tại nơi sinh', time: 'Giờ tại nơi sinh', local: 'Ngày giờ ghi nhận',
  age: 'Tuổi trong đại hạn', clock: 'Giờ lập lá số', day: 'Mốc đổi ngày', placement: 'Ngày dùng để an sao',
  lunar: 'Năm / tháng / ngày âm lịch', leap: 'Tháng nhuận', bureau: 'Ngũ hành cục', gender: 'Giới tính để tính đại hạn',
  female: 'Nữ', male: 'Nam', solar: 'Giờ Mặt Trời thực', civil: 'Giờ dân dụng',
  coords: 'Kinh độ / vĩ độ', longitude: 'Kinh độ', latitude: 'Vĩ độ', timeReference: 'Cách xác định giờ',
  zone: 'Múi giờ IANA', offset: 'Độ lệch UTC', archived: 'Thời điểm UTC',
  apply: 'Xem lá số', cancel: 'Hủy', choose: 'Chọn', try: 'Điền theo ví dụ',
  zoneHelp: 'Nhập múi giờ của nơi sinh. Trình duyệt sẽ tra quy tắc giờ địa phương áp dụng vào ngày đó.',
  offsetHelp: 'Tính cả giờ mùa hè nếu có. Có thể nhập +05:45 hoặc 5.75. Chỉ biết độ lệch thì chưa đủ để kiểm tra giờ bị lặp hay bị bỏ qua.',
  coordHelp: 'Dùng độ thập phân với dấu chấm. Kinh độ Tây và vĩ độ Nam mang dấu âm. Kinh độ Đông và vĩ độ Bắc mang dấu dương.',
  inputHelp: 'Nhập giờ địa phương ghi trên giấy tờ trước khi hiệu chỉnh. Cần biết ngày, giờ và phút.',
  private: 'Việc tính toán diễn ra trong thẻ này. Trang không ghi dữ liệu nhập vào URL hay bộ nhớ lưu trữ của trình duyệt. Hãy kiểm tra cả tiện ích mở rộng và tính năng tự động điền trước khi nhập dữ liệu cá nhân.',
  invalid: 'Hãy kiểm tra ngày giờ, tọa độ và các tùy chọn rồi thử lại.',
  badDate: 'Nhập ngày dương lịch hợp lệ trong khoảng từ năm 1901 đến năm 2098.',
  badTime: 'Nhập đúng giờ và phút đã biết. Đừng lấy 00:00 thay cho giờ chưa rõ.',
  badGender: 'Chọn giới tính dùng để tính đại hạn theo quy ước truyền thống.',
  badOffset: 'Nhập độ lệch từ −12:00 đến +14:00, chính xác đến phút.',
  badCoords: 'Kinh độ phải từ −180° đến 180°. Vĩ độ phải lớn hơn −90° và nhỏ hơn 90°.',
  badZone: 'Dùng múi giờ mà trình duyệt nhận biết, chẳng hạn Asia/Ho_Chi_Minh.',
  gap: 'Đồng hồ đã nhảy qua phút này. Hãy xem lại bản ghi và múi giờ.',
  fold: 'Phút này xuất hiện hai lần. Cần một nguồn độc lập để xác định lần nào. Bạn có thể chọn từng phương án để tính thử.',
  unsupported: 'Công cụ chưa hỗ trợ độ lệch của thời kỳ này. Giữ nguyên giá trị gốc, không làm tròn.',
  native: 'Vị trí an sao trên lá số',
  nativeNote: 'Mở từng cung để đối chiếu tên sao tiếng Việt với chữ Hán trên lá số. Khi mượn sao, sao và Tứ Hóa đi kèm vẫn ở cung gốc. Dấu “—” cho biết bộ tính không trả về nhãn tương ứng.',
  fields: 'Dữ liệu gốc', field: 'Đường dẫn JSON', value: 'Giá trị gốc',
  search: 'Tìm theo đường dẫn hoặc giá trị', reset: 'Hiện tất cả', noMatch: 'Không có trường phù hợp',
  rawNote: 'Đường dẫn bắt đầu từ openfate-ziwei-natal/1. Dữ liệu giữ nguyên chữ gốc. [] là mảng rỗng, còn null nghĩa là không có giá trị.',
  chapter: 'Số chương tiếng Trung', methods: 'Cách đọc lá số này',
  lessons: [
    ['Cung vô chính diệu có thể có Tứ Hóa không?',
      'Vô chính diệu nghĩa là không có chính tinh tọa thủ. Trong FPX-018 B, cung Quan Lộc vẫn có Văn Xương Hóa Khoa. Hai chính tinh mượn từ cung Phu Thê là Thiên Cơ và Thiên Lương. Thiên Cơ Hóa Quyền vẫn ở cung Phu Thê.'],
    ['Vì sao A và B khác nhau?',
      'FPX-018 dùng cùng thời điểm 23:36 ngày 19/06/2016 (UTC+08:00). Lá số A đổi ngày lúc 00:00 nên Phá Quân ở cung Quan Lộc. Lá số B đổi ngày lúc 23:00, dùng ngày 20/06 để an sao nên cung Quan Lộc vô chính diệu. Văn Xương vẫn ở cung Quan Lộc trên cả hai lá số.'],
    ['Tìm tam phương tứ chính như thế nào?',
      'Các vị trí được đánh số từ 0 ở Dần đến 11 ở Sửu. Cộng 6 vào chỉ số bản cung để tìm đối cung, cộng lần lượt 4 và 8 để tìm hai cung tam hợp. Nếu kết quả từ 12 trở lên thì trừ 12. Từ Tuất ở vị trí 8, ta được 2, 0 và 4. Dấu Thân nằm ở một trong 12 cung.'],
    ['Nên nhập giờ nào?',
      'Dùng giờ địa phương trước hiệu chỉnh, kèm độ lệch UTC lúc đó hoặc múi giờ IANA. Nếu dữ liệu múi giờ của trình duyệt cho biết phút đó bị bỏ qua, hãy kiểm tra bản ghi gốc. Nếu giờ bị lặp, giữ cả hai khả năng đến khi có bằng chứng độc lập. Chỉ hiệu chỉnh theo giờ Mặt Trời thực một lần.'],
  ],
  reproducible: 'Tính lại ví dụ đầu tiên',
  conventions: 'Ví dụ dùng cách an sao của phái Trung Châu và chia tháng nhuận thành hai nửa. Các trường phái khác có thể dùng quy tắc khác. Hãy cài Node.js phiên bản 20 trở lên cùng các gói theo phiên bản đã khóa, rồi chạy lệnh tại thư mục gốc của dự án.',
  engine: 'Mã nguồn tính toán', ruleGuide: 'Quy tắc Tử Vi (tiếng Anh)', mcp: 'MCP cục bộ (tiếng Anh)',
  notices: 'Giấy phép và thông báo phần mềm', guide: 'Tài liệu cho lập trình viên (tiếng Anh)',
  credits: 'Công cụ do các cộng tác viên FatePal xây dựng. OpenFate cung cấp quy tắc tính và luận giải. Phần an sao dùng iztro của SylarLong.',
  scope: 'Dành cho việc tìm hiểu văn hóa và kiểm tra phần mềm. Lá số không chứng minh độ chính xác của dự đoán.',
}
