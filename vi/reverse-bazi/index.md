# Tìm ngày giờ từ Bát tự

Những phút nào cho cùng bốn trụ năm, tháng, ngày và giờ? Chọn khoảng thời gian bạn biết để dò từng phút và tính lại hai đầu mỗi khoảng trùng khớp.

[Mở công cụ tra cứu](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Tra ngược ngày giờ theo Tứ trụ, 1900–2099 · 120° Đông · UTC+08:00 · Không dùng giờ mùa hè](https://prcrecluse.github.io/fatepal/vi/pillar-index/)

## Điều kiện tra cứu

Nhập lần lượt bốn cặp can chi của năm, tháng, ngày, giờ. Kinh độ nằm trong khoảng từ −180° đến 180°, phía Tây mang dấu âm. Chọn một độ lệch cố định như +07:00, đã tính giờ mùa hè nếu có, hoặc một tên múi giờ như Asia/Ho_Chi_Minh.

Tính cả phút đầu và phút cuối. Chọn tối đa 366 ngày trong giai đoạn 1901–2098. Nếu muốn kiểm tra riêng một phút, hãy chọn mốc nằm trong khoảng tra cứu.

Luôn nhập khoảng tra cứu và phút cần kiểm tra theo giờ dân dụng địa phương. Công cụ lập bốn trụ theo loại giờ bạn chọn và bắt đầu ngày mới lúc 00:00 hoặc 23:00 theo chính loại giờ đó. Trong cùng một giờ, trụ năm hoặc trụ tháng vẫn có thể đổi khi sang tiết khí mới.

Các khoảng được sắp theo UTC và tách ra khi độ lệch, thứ tự xuất hiện hay số thời điểm có thể có thay đổi. Công cụ gọi lại chart() để kiểm tra UTC, giờ lập Bát tự và bốn trụ ở hai đầu mỗi khoảng cũng như ở phút đã chọn nếu tính được. Hàm yêu cầu giới tính và vĩ độ nên hai mục này dùng giá trị thử cố định. Chúng không ảnh hưởng đến bốn trụ trong phép tính này.

Khi đồng hồ lùi, một mốc phút địa phương có thể ứng với hai thời điểm UTC. Mốc phút đó chỉ được đếm một lần theo giờ địa phương. Phút bị bỏ qua không có thời điểm UTC tương ứng.

## Ở TP.HCM, từ 23:22 đến 23:37 có bao nhiêu mốc phút cùng Bát tự?

Chọn ngày 29/02/2024 tại TP.HCM, kinh độ 106,6297° Đông. Dùng giờ dân dụng (UTC+07:00), đổi ngày lúc 00:00 và tìm 甲辰 丙寅 癸亥 甲子. Giữ mốc kiểm tra 23:25, chỉ thay đổi khoảng tìm kiếm.

| Khoảng tìm | Phút đầu | Phút cuối |
| --- | --- | --- |
| 23:22–23:37 | 23:22 | 23:37 |
| 22:45–00:15 | 23:00 | 23:59 |

Hai đầu cách nhau 15 phút. Tính cả 23:22 lẫn 23:37 thì có 16 mốc phút, tất cả đều khớp. Khi mở rộng từ 22:45 đến 00:15 hôm sau, có 60 mốc khớp, từ 23:00 đến 23:59 ngày 29/02. Các lần đổi cung trong ví dụ gốc không làm thay đổi bốn trụ của 16 mốc này.

### Kiểm tra lại hai khoảng giờ bằng Bash

Trong thư mục gốc của dự án FatePal đã cài đúng các gói theo tệp khóa phiên bản, hãy chạy các lệnh sau với Node.js 20 trở lên.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 癸亥 甲子",
  "from": "2024-02-29T23:22",
  "to": "2024-02-29T23:37",
  "timeZone": "Asia/Ho_Chi_Minh",
  "longitude": 106.6297,
  "solar": false,
  "midnight": true,
  "probe": "2024-02-29T23:25"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 癸亥 甲子",
  "from": "2024-02-29T22:45",
  "to": "2024-03-01T00:15",
  "timeZone": "Asia/Ho_Chi_Minh",
  "longitude": 106.6297,
  "solar": false,
  "midnight": true,
  "probe": "2024-02-29T23:25"
}
JSON
```

## Kết quả mẫu

Ngày 15/06/1995, tại kinh độ 120° Đông với độ lệch UTC+08:00, 09:37 theo giờ dân dụng là 09:36:44 theo giờ Mặt Trời thực. Tìm 乙亥 壬午 丁丑 乙巳 với quy ước đổi ngày lúc 23:00.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Tính lại phút đầu và phút cuối

| Giờ địa phương | UTC | Giờ lập Bát tự | Tứ trụ |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## Điều gì làm kết quả thay đổi?

### Chênh 16 giây, phút đầu dịch đi một phút

| Giờ dùng để lập Bát tự | Giờ địa phương khớp | Giờ tính tại 09:37 |
| --- | --- | --- |
| Giờ dân dụng | 09:00–10:59 | 09:37:00 |
| Giờ Mặt Trời thực | 09:01–11:00 | 09:36:44 |

Công cụ kiểm tra ở giây thứ 0 của từng phút. Nếu chỉ xét đầu mỗi giờ dân dụng trong năm 1995 thì có hai mốc khớp, 09:00 và 10:00. Xét từng phút thì có 120 mốc. Chỉ dựa vào bốn trụ, ta không có căn cứ để ưu tiên 09:37 trong ví dụ này.

### Vì sao có hai lần 01:30?

Ngày 03/11/2024 ở New York, đồng hồ hai lần chỉ 01:30. Theo giờ dân dụng, cả hai đều cho 甲辰 甲戌 辛未 己丑. Khi dùng giờ Mặt Trời thực tại kinh độ 74,006° Tây, trụ giờ thay đổi ở lần đầu.

| Độ lệch so với UTC | UTC | Giờ Mặt Trời thực | Trụ giờ |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Từ 00:30 đến 03:15, theo giờ dân dụng có 120 mốc phút địa phương khớp, ứng với 180 thời điểm UTC. Theo giờ Mặt Trời thực, hai con số này là 100 và 120. Ngày 10/03 cùng năm, đồng hồ nhảy qua 02:30. Độ lệch cố định không cho biết khi nào đồng hồ lặp lại hoặc bỏ qua một khoảng.

## Dữ liệu múi giờ và độ chính xác

Trình duyệt dùng dữ liệu lịch sử múi giờ có sẵn trên thiết bị. Trang không đọc được số phiên bản. Kết quả có thể khác nhau giữa các thiết bị. Nếu cần dùng lại cùng phiên bản dữ liệu, hãy đặt requiredTzdb khi chạy bằng dòng lệnh. Công cụ lấy mẫu cách nhau 30 phút trong 36 giờ trước và sau mỗi mốc nên có thể bỏ sót độ lệch chỉ áp dụng trong thời gian rất ngắn.

Độ lệch phải nằm trong khoảng từ UTC−12 đến UTC+14 và là số phút nguyên. Độ lệch có phần giây được giữ nguyên và không dùng để lập Bát tự. Công cụ dùng kinh độ và múi giờ bạn chọn, không tra cứu vị trí. Kết quả khớp ở giây thứ 0 chưa chắc đúng ở những giây còn lại của phút đó.

## Dùng ngoại tuyến và bảo vệ dữ liệu

Lưu tệp HTML gốc trước khi nhập dữ liệu để có thể dùng ngoại tuyến. Trình duyệt tính trong luồng nền. Khi dùng chung màn hình, hãy xóa thông tin sau khi tra cứu. Các liên kết ngôn ngữ, Markdown và mã nguồn mở trang khác mà không mang theo dữ liệu đã nhập.

Mọi ví dụ đều là giả lập. Lịch pháp không thể xác nhận chính xác phút sinh hay danh tính của một người. Hãy dùng kết quả để tìm hiểu lịch và văn hóa.

## Tính lại ví dụ cả năm

Trong thư mục gốc của dự án FatePal đã cài đúng các gói theo tệp khóa phiên bản, hãy chạy các lệnh sau với Node.js 20 trở lên.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Nguồn và ghi công phần mềm

Những người đóng góp cho FatePal đã mở rộng ví dụ tra theo giờ của OpenFate thành phép tra từng phút và tính lại hai đầu mỗi khoảng. Mã nguồn dùng giấy phép MIT. Các ví dụ, phần giải thích và các trường đã điều chỉnh trong kết quả dùng giấy phép CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Mã nguồn · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Kết quả tính mẫu](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Ví dụ gốc tại TP.HCM (tiếng Việt)](https://github.com/PRCrecluse/fatepal/blob/main/README.vi.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [So sánh khoảng giờ sinh (tiếng Anh)](https://prcrecluse.github.io/fatepal/birth-time/)
