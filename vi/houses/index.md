# Whole Sign và Equal House

Nhập ngày giờ UTC và tọa độ để so sánh 12 đỉnh nhà và vị trí của 10 thiên thể theo hai hệ nhà. Nếu chưa biết địa điểm, bạn vẫn có thể tính kinh độ hoàng đạo địa tâm ngay trong trình duyệt.

[So sánh hệ nhà Whole Sign và Equal House · FatePal](https://prcrecluse.github.io/fatepal/vi/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Hãy đổi giờ địa phương sang UTC và kiểm tra lại ngày. Nếu đồng hồ lùi giờ, hãy xác định đúng lần xuất hiện của giờ đó. Tính ngay tại đây. Trang không lưu dữ liệu bạn nhập hay thêm dữ liệu vào URL.

## Đài Bắc · Vì sao Sao Kim lùi một nhà?

Lúc 02:00 ngày 9 tháng 4 năm 2024 ở Đài Bắc (UTC+08:00), giờ UTC là 18:00:00 ngày 8 tháng 4. Tại vĩ độ 25.033° Bắc, kinh độ 121.5654° Đông, Điểm Mọc có kinh độ hoàng đạo 307.73473863°, tức 7.73473863° trong cung Bảo Bình. Whole Sign bắt đầu nhà 1 ở đầu cung Bảo Bình, tại 300°. Equal House bắt đầu ngay tại Điểm Mọc.

Sao Kim vẫn ở 4.42743609°. Theo Whole Sign, nhà 3 bắt đầu ở 0°. Theo Equal House, nhà 2 đi từ 337.73473863° qua 0° và kết thúc ngay trước 7.73473863°. Sao Kim nằm trong khoảng đó. Sao Diêm Vương từ nhà 1 sang nhà 12. Tám thiên thể còn lại giữ nguyên nhà.

| Thiên thể | Kinh độ | Cung | Whole Sign | Equal House |
| --- | --- | --- | --- | --- |
| Mặt Trời | 19.386169234202555° | Bạch Dương | 3 | 3 |
| Mặt Trăng | 19.183407417781382° | Bạch Dương | 3 | 3 |
| Sao Thủy | 24.804845298367695° | Bạch Dương | 3 | 3 |
| Sao Kim | 4.427436087322974° | Bạch Dương | 3 | 2 |
| Sao Hỏa | 343.0402106413709° | Song Ngư | 2 | 2 |
| Sao Mộc | 49.04157185247101° | Kim Ngưu | 4 | 4 |
| Sao Thổ | 344.45219616504414° | Song Ngư | 2 | 2 |
| Sao Thiên Vương | 51.170277139901884° | Kim Ngưu | 4 | 4 |
| Sao Hải Vương | 358.1927736424227° | Song Ngư | 2 | 2 |
| Sao Diêm Vương | 301.9671437120037° | Bảo Bình | 1 | 12 |

Điểm Mọc 307.7347386321086° · Thiên Đỉnh (MC) 231.47417551575214°

### Đỉnh của 12 nhà

Kinh độ tính từ 0° Bạch Dương. Mỗi khoảng gồm điểm đầu và loại trừ điểm cuối.

| Nhà | Whole Sign | Equal House |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Sao Kim · Trường dữ liệu gốc

Đường dẫn trong trace tính từ gốc của toàn bộ JSON. Các tham chiếu góc chiếu trong chart tính từ chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## Vì sao ở TP.HCM, chỉ một phút làm số thiên thể đổi nhà từ 10 xuống 0?

Tại 10.8231° Bắc, 106.6297° Đông, 23:24 và 23:25 ngày 29 tháng 2 năm 2024 (UTC+07:00) ứng với 16:24 và 16:25 UTC cùng ngày. Điểm Mọc đi từ 239.785145° sang 240.015781°, vừa qua ranh giới giữa Bọ Cạp và Nhân Mã.

Whole Sign đổi điểm đầu nhà 1 từ 210° sang 240°. Equal House đi theo Điểm Mọc. Lúc 23:24, Mặt Trăng thuộc nhà 1 theo Whole Sign và nhà 12 theo Equal House. Một phút sau, cả hai đều xếp Mặt Trăng vào nhà 12. Hai con số 10 và 0 cho biết số thiên thể có vị trí nhà khác nhau giữa hai hệ tại từng thời điểm.

[Hướng dẫn về giờ tại TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/) · [JSON](https://prcrecluse.github.io/fatepal/vi/guides/example.json)

### TP.HCM 23:24

2024-02-29T23:24:00+07:00 = 2024-02-29T16:24:00Z

- Điểm Mọc · 239.78514526869873°

- Mặt Trăng · Kinh độ · 216.6451717324136°

- Whole Sign → Equal House · 1 → 12

- Đổi nhà · 10 / 10

```
printf '%s\n' '{"datetime":"2024-02-29T16:24:00Z","latitude":10.8231,"longitude":106.6297}' | node experiments/house-comparison/run.mjs --trace Moon
```

### TP.HCM 23:25

2024-02-29T23:25:00+07:00 = 2024-02-29T16:25:00Z

- Điểm Mọc · 240.01578199519668°

- Mặt Trăng · Kinh độ · 216.65356521665421°

- Whole Sign → Equal House · 12 → 12

- Đổi nhà · 0 / 10

```
printf '%s\n' '{"datetime":"2024-02-29T16:25:00Z","latitude":10.8231,"longitude":106.6297}' | node experiments/house-comparison/run.mjs --trace Moon
```

## Cách xác định nhà

So sánh khoảng cách tính bằng độ từ đầu cung của mỗi thiên thể và từ đầu cung của Điểm Mọc. Nếu số độ của thiên thể nhỏ hơn, Equal House xếp thiên thể đó vào nhà liền trước. Trước nhà 1 là nhà 12. Gần ranh giới, hãy dùng giá trị đầy đủ.

A là kinh độ của Điểm Mọc, L là kinh độ hoàng đạo của thiên thể, h là số nhà từ 1 đến 12. Đơn vị góc là độ. Điểm Mọc là giao điểm phía đông của đường chân trời và hoàng đạo. Thiên Đỉnh được tính riêng nên có thể khác đỉnh nhà 10.

```
wrap(x) = ((x % 360) + 360) % 360
Whole Sign · B = 30 × floor(A / 30)
Equal House · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## Nếu chỉ biết ngày giờ UTC thì sao?

Tắt tùy chọn dùng địa điểm. Bạn vẫn xem được kinh độ hoàng đạo địa tâm, chuyển động và góc chiếu của 10 thiên thể. Điểm Mọc, Thiên Đỉnh và các nhà không xác định được. Điền hai số 0 sẽ chỉ đúng giao điểm của xích đạo và kinh tuyến gốc.

Nhập ngày UTC theo lịch Gregory từ năm 1900 đến 2099. Tọa độ dùng độ thập phân, có thể dùng dấu phẩy hoặc dấu chấm. Kết quả dùng dấu chấm. Vĩ Bắc và kinh Đông mang dấu dương. Vĩ độ nằm giữa −90° và +90°, không gồm hai đầu. Kinh độ nhận cả −180° và +180°. Nếu không xác định được giao điểm phía đông, phép tính theo địa điểm sẽ dừng.

### Đường đổi ngày

Ở vĩ độ 5° Bắc, 00:25 ngày 1 tháng 1 năm 2024 (UTC+14:00) và 00:25 ngày 31 tháng 12 năm 2023 (UTC−10:00) đều ứng với 10:25 UTC ngày 31 tháng 12 năm 2023. Hãy thử +180° và −180°. Đây là cùng một kinh tuyến nên kết quả trùng nhau. Khi đổi hệ nhà, bốn thiên thể đổi nhà.

## Khi bốn chữ số thập phân che mất ranh giới

Giữ giờ UTC của ví dụ Đài Bắc, đặt vĩ độ bằng 0°. Với hai kinh độ 166.5794380492573° Đông và 166.5794400492573° Đông, trình đọc đều hiển thị Điểm Mọc là 4.4274°. Theo Equal House, Sao Kim thuộc nhà 1 tại điểm đầu và nhà 12 tại điểm sau. Hai tọa độ được tạo riêng để kiểm tra ranh giới số học.

Điểm trên đỉnh thuộc nhà bắt đầu tại đó. 360° trở về 0°. Bảng chỉ giữ bốn chữ số sau dấu thập phân của kinh độ. Phép tính dùng giá trị gốc và kiểm tra từng khoảng riêng. Ở giới hạn chính xác của số thực dấu phẩy động, hai phép kiểm tra có thể khác nhau. Cảnh báo dưới 0.0001° chỉ nói về độ chính xác khi hiển thị.

## Thử tính lại một trong 336 ví dụ công khai

168 cặp dữ liệu mô phỏng gồm 232 thời điểm UTC khác nhau. Một số cặp chỉ thay đổi thiết lập lịch Trung Hoa. Giữ cả hai vế được 336 dòng. Gộp các dòng trùng thời điểm, vĩ độ và kinh độ còn 288 bản đồ sao. Mỗi bản đồ có 10 vị trí để so sánh.

| Dữ liệu | Số bản đồ | Vị trí | Đổi nhà | Giữ nguyên |
| --- | --- | --- | --- | --- |
| Tất cả | 336 | 3360 | 1659 | 1701 |
| Bỏ trùng | 288 | 2880 | 1375 | 1505 |

Trong 336 dòng, 42 dòng giữ nguyên mọi vị trí nhà, ví dụ FPX-007-A. Có 37 dòng đổi nhà cả 10 thiên thể, ví dụ FPX-001-A. Các con số chỉ mô tả bộ mẫu này.

Với các giá trị tham chiếu đã lưu từ Skyfield và DE421 cho Điểm Mọc, Mặt Trời và Mặt Trăng, cả 1.344 phép kiểm tra nhà của Mặt Trời và Mặt Trăng theo hai hệ đều trùng khớp. Tám thiên thể khác chỉ được đối chiếu giữa kết quả của bộ tính và phép kiểm tra theo khoảng. Phép thử kiểm tra cách xác định nhà, không đánh giá độ chính xác của dự đoán.

## Nguồn và cách dùng ngoại tuyến

Bộ tính dùng hoàng đạo nhiệt đới và hệ tọa độ địa tâm theo mặt phẳng hoàng đạo thực tại ngày tính. Năm loại góc chiếu chính có dung sai 6°. Trình đọc gốc giữ hệ Whole Sign. Phần so sánh bổ sung Equal House không tạo lại lời giải hay xét lại các mẫu hình theo hệ này.

Trước khi nhập dữ liệu cá nhân, lưu trang ở dạng chỉ HTML. Mở tệp bằng trình duyệt hiện đại có bật JavaScript để tính khi ngoại tuyến. Đổi ngôn ngữ sẽ mở trang khác và trở về ví dụ Đài Bắc.

Từ thư mục gốc của mã nguồn, dùng Node.js 20 trở lên, cài các thư viện theo phiên bản trong tệp khóa rồi chạy các lệnh dưới đây.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal contributors đã dùng thời điểm và tọa độ mô phỏng từ Chart Pairs 1.0.0 để so sánh hai hệ nhà. Dữ liệu và lời giải theo giấy phép CC BY 4.0. Hãy ghi công FatePal contributors, OpenFate Engineering, OpenFate và Donald Cross. Phần mềm dùng giấy phép MIT.

[Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Kiểm tra vị trí (tiếng Anh)](https://prcrecluse.github.io/fatepal/verification/) · [Ví dụ về giờ địa phương (tiếng Anh)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

