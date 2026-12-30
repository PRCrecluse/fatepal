# Ở TP.HCM, điểm Mọc và Thiên Đỉnh có chuyển cung cùng lúc không?

FatePal Chart Lab 1.5.0 · TP.HCM · Asia/Ho_Chi_Minh

Trong ví dụ này, Điểm Mọc đổi cung ở mẫu 23:25. Đến mẫu 23:26, Thiên Đỉnh mới đổi cung.

[Kết quả · JSON](https://prcrecluse.github.io/fatepal/vi/guides/example.json) · [Mã nguồn bài viết](https://github.com/PRCrecluse/fatepal/blob/main/README.vi.md)

Giả sử gia đình chỉ nhớ giờ sinh trong khoảng **23:22 đến 23:37 ngày 29/02/2024**. Nếu chỉ lập lá số ở [hai đầu khoảng giờ](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/vi.md), bạn sẽ thấy cả điểm Mọc lẫn Thiên Đỉnh (MC) đều đã chuyển cung. Nhưng ở **23:25**, điểm Mọc đã sang Nhân Mã, còn Thiên Đỉnh vẫn ở Sư Tử.

FatePal Chart Lab cho phép đối chiếu **Bát tự, Tử Vi Đẩu Số và chiêm tinh học phương Tây** theo từng phút. Trong ví dụ giả lập này, ta giữ nguyên tọa độ 10,8231° Bắc, 106,6297° Đông, dùng giờ dân dụng tại TP.HCM (`Asia/Ho_Chi_Minh`, UTC+07:00) và tính ngày mới từ 00:00 (`midnight: true`). Ta tắt hiệu chỉnh theo giờ Mặt Trời thực (`solar: false`).

| Giờ TP.HCM | Giờ UTC cùng ngày | Điểm Mọc | Thiên Đỉnh |
| --- | --- | --- | --- |
| 23:24 | 16:24 | 239,7851° · Bọ Cạp | 149,4963° · Sư Tử |
| 23:25 | 16:25 | 240,0157° · Nhân Mã | 149,7585° · Sư Tử |
| 23:26 | 16:26 | 240,2463° · Nhân Mã | 150,0208° · Xử Nữ |

[**Công cụ MCP cục bộ cho Bát tự, Tử vi và chiêm tinh phương Tây**](https://prcrecluse.github.io/fatepal/vi/local-tools/) · [Tải ZIP ngoại tuyến](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Lược đồ đầu vào](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Thử ví dụ của thành phố](https://prcrecluse.github.io/fatepal/vi/local-tools/#region) · `node check.mjs --city ho-chi-minh` · [Kiểm tra cả 18 ví dụ](https://prcrecluse.github.io/fatepal/vi/local-tools/#start)

Các số đo là kinh độ hoàng đạo, tính từ 0° Bạch Dương. Điểm Mọc vượt mốc 240° trước khi Thiên Đỉnh vượt mốc 150°. Lấy mẫu mỗi phút chỉ cho biết **phút đầu tiên ghi nhận cung mới**. Muốn biết chính xác thời điểm chuyển cung đến từng giây thì ba dòng trên chưa đủ.

**[Vì sao sao Thổ ở nhà 7 lại chuyển sang nhà 6?](https://prcrecluse.github.io/fatepal/vi/datasets/#house_placements)** Đối chiếu hai cách chia nhà trên cùng lá số FPX-051-A. Ví dụ Python dùng kinh độ chưa làm tròn để kiểm tra vị trí so với đỉnh nhà. [Tra cứu 31 bảng trong 10 bộ dữ liệu](https://prcrecluse.github.io/fatepal/vi/datasets/).

[**Từ một lá số, làm sao tra lại mười bảng gốc?**](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-025-B) FPX-025-B dùng `FPX-001-A` trong bảng cung Tử vi và `FPX-025-A` trong bảng nhà. Tra từng danh sách bí danh để tìm đúng dòng.

[**Khi nào có thể dùng trụ giờ Bát tự để loại một phương án Tử Vi?**](https://prcrecluse.github.io/fatepal/vi/datasets/#mcp_checks) Với Mệnh tại Sửu (丑), Thân tại Mão (卯) và trụ giờ Nhâm Tý (壬子), cả hai phương án đều được giữ lại nếu chưa rõ cách chia giờ ([FPH-646](https://prcrecluse.github.io/fatepal/vi/datasets/#FPH-646)) hoặc hai bên chia giờ khác nhau ([FPH-074](https://prcrecluse.github.io/fatepal/vi/datasets/#FPH-074)). Nếu giả định cùng cách chia giờ ([FPH-360](https://prcrecluse.github.io/fatepal/vi/datasets/#FPH-360)), cả hai đều không khớp. [Từ yêu cầu gửi công cụ tìm lại lá số gốc](https://prcrecluse.github.io/fatepal/vi/datasets/#trace=FPX-025-A-2-swap-shared) · [Chấm 858 yêu cầu](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Tải trọn 10 bộ dữ liệu](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Giờ sinh lặp lại có làm thay đổi lá số?**](https://prcrecluse.github.io/fatepal/vi/repeated-time/#repeat=FPX-050-0130-solar_00) Trong 24 lần lùi đồng hồ, 1.320 phút xuất hiện hai lần. Theo giờ đồng hồ, trụ giờ của hai lần luôn giống nhau. Theo giờ Mặt Trời thực, có 624 phút cho hai trụ giờ khác nhau. Chọn một phút để đọc từng chương tương ứng. [Phương pháp và dữ liệu](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Bộ ngoại tuyến](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Mỗi cách tính đều cho 123 phút. Có bao nhiêu phút trùng nhau?](https://prcrecluse.github.io/fatepal/vi/datasets/#intervals)** Với 甲辰 丁卯 戊戌 庚申, cả giờ dân dụng và giờ Mặt Trời thực đều cho 123 phút khớp. Có 112 phút trùng nhau nên khi gộp lại và loại trùng, ta được 134 phút. 1900–2099 · 120° Đông · UTC+08:00 · Đổi ngày lúc 23:00 · Không áp dụng giờ mùa hè.

## Tìm hai lần chuyển cung trong kết quả

Dùng Node.js 20 trở lên có dữ liệu múi giờ ICU và npm. Sau khi [cài các gói phụ thuộc](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run), mở Bash tại thư mục gốc của dự án và chạy cả khối sau. Giá trị `female` được giữ cố định cho quy tắc tính đại vận.

```bash
node --input-type=module <<'JS'
import { scan } from './experiments/window/scan.mjs'

const result = scan({
  date: '2024-02-29', from: '23:22', to: '23:37', zone: 'Asia/Ho_Chi_Minh',
  latitude: 10.8231, longitude: 106.6297, gender: 'female',
  solar: false, midnight: true
})
const { clock, fields, rows, stats } = result
const changes = fields.filter(f => f.firstChange !== null)
const samples = rows.map(({ local, utc, ascendant, ascendantSign, midheaven, mcSign }) =>
  ({ local, utc, ascendant, ascendantSign, midheaven, mcSign }))
console.log(JSON.stringify({ minutes: clock.wallMinutes, stable: stats.stableFields,
  changes, fields, samples }, null, 2))
JS
```

Tính cả hai đầu mút, ta có **16 mốc giờ**, đánh số từ 0. Trong `changes`, trường `ascendantSign` có `firstChange` bằng 3. Hãy so sánh `samples[2]` với `samples[3]` để thấy `Scorpio` (Bọ Cạp) đổi thành `Sagittarius` (Nhân Mã). Với `mcSign`, chỉ số là 4. So sánh `samples[3]` với `samples[4]` sẽ thấy `Leo` (Sư Tử) đổi thành `Virgo` (Xử Nữ). Hai trường `ascendant` và `midheaven` cho số đo bằng độ, dùng dấu chấm thập phân trong JSON.

## Trụ giờ và cung Mệnh có đổi theo không?

Trong `fields`, đọc `year`, `month`, `day`, `hour` theo thứ tự năm, tháng, ngày, giờ. Cả 16 lần đều ra **甲辰 丙寅 癸亥 甲子**. Trụ ngày là Quý Hợi (癸亥), trụ giờ là Giáp Tý (甲子). Trong Tử Vi, cung Mệnh (`lifeBranch`) và Thân (`bodyBranch`) đều an tại Dần (寅).

Trong 12 trường mà [chương trình](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/scan.mjs) theo dõi, **10 trường giữ nguyên giá trị**. Bạn có thể kiểm tra con số này ở `stable`. Hai góc đo bằng độ vẫn dịch chuyển từ phút này sang phút khác.

[Tự chọn khoảng giờ](https://prcrecluse.github.io/fatepal/birth-time/) · [Cách dùng hàm `scan`](https://github.com/PRCrecluse/fatepal/blob/main/docs/api.md#how-do-i-compare-a-range-of-times) · [Cách xử lý giờ bị lặp hoặc bị bỏ qua](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/README.md)

## Dùng MCP trên máy để kiểm tra riêng mốc 23:25

Với [`local_chart` (hướng dẫn bằng tiếng Anh)](https://prcrecluse.github.io/fatepal/local-mcp/), hãy giữ ngày, tọa độ và cách tính giờ như trên. Trong `input`, điền `"23:25"` vào `time`, `7` vào `offset` và `"Asia/Ho_Chi_Minh"` vào `timeZone`. Lúc này `summary.ascendantSign` đã là `Sagittarius`, còn `summary.midheaven` mới đạt 149,7585°. Để xem tên cung của Thiên Đỉnh, hãy đối chiếu với `mcSign` trong kết quả của `scan`.

Tải `FatePal-Local-MCP-1.5.0.zip` từ [trang phát hành](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0), giải nén rồi mở Bash trong thư mục vừa giải nén. Dùng `shasum` và Node.js 20 trở lên để chạy các ví dụ có sẵn. Yêu cầu số 6 minh họa cách gọi `local_chart`.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Trong [ví dụ Tử Vi về `wealth-seal-lu` (tiếng Anh)](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-seal-lu), lúc 08:59, Mệnh và Lộc Tồn cùng ở Dần. Để giáp Lộc Tồn, Thiên Tướng và Thiên Lương phải ở hai cung Sửu và Mão. Trên lá số này, Thiên Tướng ở Mão, còn Thiên Lương ở Thìn nên kết quả là `miss`.

Mỗi chương có nguyên văn tiếng Trung và phần chú giải viết riêng bằng tiếng Anh. Hãy kiểm tra xem ứng dụng khách MCP có lưu hay chuyển tiếp dữ liệu nhập và kết quả hay không.

## Phiên bản, quyền riêng tư và nguồn

Ví dụ dùng FatePal Chart Lab **1.5.0** và Birth Time Windows **1.0.0**. Giao diện có tiếng Anh, tiếng Trung giản thể và tiếng Trung phồn thể. Sau khi cài đặt, bạn có thể chạy đoạn mã trên ngoại tuyến. Hãy dùng dữ liệu giả lập khi chia sẻ kết quả. Ngày giờ sinh và tọa độ thật có thể còn trong lịch sử dòng lệnh. Các phép đối chiếu này dùng để kiểm tra cách lập lá số và không chứng minh khả năng dự đoán.

FatePal contributors xây dựng công cụ đối chiếu. Các bộ tính và quy tắc luận giải gốc do OpenFate cung cấp. Mã nguồn dùng [giấy phép MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). [Dữ liệu Birth Time Windows](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md), [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), danh mục quy tắc và phần luận giải đã biên soạn lại dùng [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Khi chia sẻ lại, hãy [ghi công tác giả và dẫn nguồn](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), kèm giấy phép và nêu rõ những thay đổi của bạn.

## Vì sao cả ba phút đều cho cùng một cảnh báo về trụ giờ?

Dán bốn trụ của mốc 23:25 vào [công cụ kiểm tra Tứ trụ của FatePal](https://fatepal.ai/vi/developers/examples). Thử lại với 23:24 và 23:26. Ba mốc có cùng chuỗi dù điểm Mọc và Thiên Đỉnh đổi cung ở những phút khác nhau.

```text
甲辰 丙寅 癸亥 甲子
```

Nếu lấy can Quý (癸) của ngày đang hiển thị để tính giờ Tý, công cụ kiểm tra sẽ cho Nhâm Tý (壬子). Trong ví dụ này, ngày vẫn là Quý Hợi đến nửa đêm, còn can giờ đã được tính theo ngày Giáp Tý kế tiếp từ 23:00 nên trụ giờ là Giáp Tý (甲子). Hãy [đối chiếu hai cách đổi ngày trong giờ Tý](https://fatepal.ai/vi/learn/calendar/zi-hour-rollover) trước khi sửa dữ liệu.

## Ba cách kiểm tra kết quả lá số

- [Tra ngược ngày giờ theo Tứ trụ, 1900–2099](https://prcrecluse.github.io/fatepal/vi/pillar-index/#qingming) Ở 120° Đông, tính theo giờ mặt trời thật, 甲辰 丁卯 戊戌 庚申 khớp ba phút ngày 4 tháng 4 năm 2024 và hai giờ ngày 20 tháng 3 năm 2084.
- [Tra ngược giờ từ tứ trụ](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/) Với kinh độ 120° Đông và múi giờ UTC+08:00, từ 09:00 đến 10:59 ngày 15/06/1995 đều cho cùng một tứ trụ. 09:37 chỉ là một trong các thời điểm phù hợp.
- [Xem từng cung Tử Vi](https://prcrecluse.github.io/fatepal/vi/palaces/) Ở lá số B của FPX-018, cung Quan Lộc vô chính diệu vẫn có Văn Xương hóa Khoa. Thiên Cơ và Thiên Lương nằm ở cung Phu Thê đối diện.
- [So sánh hai hệ nhà](https://prcrecluse.github.io/fatepal/vi/houses/) Trong ví dụ Đài Bắc, kinh độ của sao Kim không đổi. Sao Kim nằm ở nhà 3 theo hệ toàn cung và nhà 2 theo hệ chia đều bắt đầu từ điểm mọc.

Từ 23:22 đến 23:37 ở TP.HCM có 16 mốc phút nếu tính cả hai đầu. Hãy đối chiếu Bát tự và 12 cung Tử Vi ở các mốc này. Với ví dụ chiêm tinh phương Tây, thử chuyển từ 23:24 sang 23:25 để xem số thiên thể đổi nhà giảm từ 10 xuống 0. Các ví dụ đều dùng dữ liệu giả định.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Ví dụ ở các nơi khác

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
