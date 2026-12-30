# MCP cho Bát tự và Tử vi trên máy bạn · FatePal

Dùng Node.js để chạy 18 công cụ Bát tự, Tử vi Đẩu số và chiêm tinh phương Tây. Chạy lại từng ví dụ rồi đối chiếu lời giải với các trường mà máy chủ trả về.

[Hướng dẫn công cụ](https://prcrecluse.github.io/fatepal/vi/local-tools/) · [Tải ZIP ngoại tuyến](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Lược đồ đầu vào](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## Điều gì thay đổi sau mỗi phút?

Ví dụ dùng giờ Mặt Trời biểu kiến ngày 04/04/2024 tại kinh độ 120° Đông, UTC+08:00. Mười thời điểm cho ba cách gợi ý nhìn lại công việc. Câu hỏi cuối giữ nguyên lời văn dù căn cứ thay đổi từng phút.

Trong lần bàn giao gần nhất, bước nào được chú ý?

- A · 15:00–15:02 · Phân bổ nguồn lực có hạn / Đối chiếu quyết định với hướng dẫn đáng tin cậy
- B · 15:03–15:05 · Soạn bản nháp để người khác dùng tiếp / Đối chiếu quyết định với hướng dẫn đáng tin cậy
- C · 15:06–15:09 · Soạn bản nháp để người khác dùng tiếp / Chia đều một việc với đồng nghiệp

[Xem ví dụ](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_birth_time_report)

## Quyền riêng tư và giới hạn

Dữ liệu mẫu đều là giả lập. Máy chủ chạy ngoại tuyến nhưng ứng dụng khách có thể lưu hoặc chuyển tiếp nội dung. Hãy dùng ứng dụng đáng tin cậy, xin phép người liên quan và bỏ tên riêng. Lá số chỉ phục vụ tìm hiểu văn hóa, không xác định giờ sinh hay dự báo sự kiện.

## Điểm Mọc và Thiên Đỉnh ở TP.HCM có đổi cung cùng phút không?

TP.HCM · 2024-02-29 · Asia/Ho_Chi_Minh

Điểm Mọc chuyển từ Bọ Cạp sang Nhân Mã lúc 23:25. Đến 23:26, Thiên Đỉnh mới vượt 150°, từ 149,7585° lên 150,0208°. Bốn trụ giữ nguyên cả ba phút.

| Giờ ghi nhận | Giờ Bát tự | Tứ trụ | Cung Mọc · Thiên Đỉnh |
| --- | --- | --- | --- |
| 23:24 | 23:24:00 | 甲辰 丙寅 癸亥 甲子 | Scorpio · 149.4963° |
| 23:25 | 23:25:00 | 甲辰 丙寅 癸亥 甲子 | Sagittarius · 149.7585° |
| 23:26 | 23:26:00 | 甲辰 丙寅 癸亥 甲子 | Sagittarius · 150.0208° |

Thử ví dụ của thành phố

```sh
node check.mjs --city ho-chi-minh
```

[Xem cách tính](https://prcrecluse.github.io/fatepal/vi/guides/) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/ho-chi-minh.jsonl) · [Yêu cầu · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Mã nguồn và dữ liệu mẫu](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Bắt đầu

Giải nén tệp ZIP rồi mở dòng lệnh trong thư mục đó. Với Node.js 20 trở lên, bạn có thể chạy một ví dụ hoặc kiểm tra toàn bộ mà không cần cài thêm gói hay dùng khóa API.

Chạy một ví dụ

```sh
node check.mjs local_birth_time_report
```

Kiểm tra cả 18 ví dụ

```sh
node check.mjs
```

Đọc đường dẫn từ result.structuredContent. Số lượng là độ dài mảng. Lệnh trả về toàn bộ kết quả có cấu trúc. Ngôn ngữ của các trường gốc tùy theo yêu cầu hoặc bộ máy tính toán. 71 phép kiểm tra áp dụng cho những ví dụ này.

## Chọn công cụ

Cờ đầu tiên cho phép nhận dữ liệu cục bộ và bật 7 công cụ cơ bản. Chọn thêm nhóm cần dùng. Với ứng dụng khách stdio, nhập đường dẫn tuyệt đối tới Node và fatepal.mjs, rồi truyền từng cờ dưới dạng một đối số riêng. Trang này chỉ tạo lệnh.

```sh
node fatepal.mjs --allow-local-inputs
```

- Công cụ cơ bản (7) · `--allow-local-inputs`
- So sánh cá nhân (+1) · `--allow-personal-reports`
- Khảo sát lá số (+3) · `--allow-chart-studies`
- Vận hạn và thời gian (+6) · `--allow-timing`
- Chưa rõ giờ sinh (+1) · `--allow-birth-time-report`

## Công cụ cơ bản

### 01 · 01:30 ở New York ứng với lúc nào?

Ngày 07/11/2021, đồng hồ chỉ 01:30 hai lần, tương ứng 05:30 và 06:30 UTC. Giữ cả hai khả năng cho tới khi xác định được độ lệch giờ.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_resolve_time)

Chạy một ví dụ

```sh
node check.mjs local_resolve_time
```

Trường cần kiểm tra · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Có thể tra mục lục Tử vi mà chưa biết giờ sinh không?

Có. Mục lục liệt kê 13 chương và 83 mã quy tắc. Chương đầu có mã life. Bạn chưa cần nhập thông tin sinh để chọn chương.

[`local_catalog`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_catalog)

Chạy một ví dụ

```sh
node check.mjs local_catalog
```

Trường cần kiểm tra · `result.structuredContent`

- `/system` → `"ziwei"`
- Số lượng `/chapters` → `13`
- Số lượng `/rules` → `83`
- `/chapters/0/id` → `"life"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · Nếu chọn lần 01:30 đầu tiên thì sao?

Với UTC−04:00, bốn trụ là 辛丑 戊戌 己未 乙丑. Cung Mệnh ở Tuất (戌) và cung Mọc là Xử Nữ.

[`local_chart`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_chart)

Chạy một ví dụ

```sh
node check.mjs local_chart
```

Trường cần kiểm tra · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Vì sao chương một nhắc đến hai sao?

Cung Mệnh ở Sửu (丑) có cả Thái Dương (太陽) và Thái Âm (太陰). Đối chiếu địa chi, danh sách sao và mã quy tắc để thấy căn cứ của lời giải.

[`local_chapter`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_chapter)

Chạy một ví dụ

```sh
node check.mjs local_chapter
```

Trường cần kiểm tra · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Lá số có Đại Tam Hợp không?

Không có tổ hợp nào đạt yêu cầu. Ngay cả tổ hợp gần nhất cũng trượt ba phép kiểm tra. Có thể xem riêng từng điều kiện chưa đạt.

[`local_rule`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_rule)

Chạy một ví dụ

```sh
node check.mjs local_rule
```

Trường cần kiểm tra · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Số lượng `/result/instances` → `0`
- Số lượng `/evidence/failedChecks` → `3`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Gợi ý về quan hệ dựa vào những chi nào?

Chi ngày Sửu (丑) xung chi giờ Mùi (未). Đường dẫn chỉ đến tương tác trong một lá số. Kết quả không đo mức độ hòa hợp của hai người.

[`local_relationship`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_relationship)

Chạy một ví dụ

```sh
node check.mjs local_relationship
```

Trường cần kiểm tra · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Căn cứ có thể đổi dù lời văn giữ nguyên không?

Khi đổi 09:37 thành 13:37, chương tình cảm Bát tự bằng tiếng Anh giữ nguyên câu chữ. Cả đường dẫn lẫn giá trị được trích đều thay đổi.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_compare_chapter)

Chạy một ví dụ

```sh
node check.mjs local_compare_chapter
```

Trường cần kiểm tra · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs
```

[Dòng dữ liệu gốc 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## So sánh cá nhân

### 08 · Đổi ngày lúc 23 giờ thay vì nửa đêm có ảnh hưởng gì?

Với cùng thời điểm 23:36, báo cáo công việc giữ nguyên năm nhận xét và thay đổi năm nhận xét khác. Can ngày chuyển từ Nhâm (壬) sang Quý (癸).

[`local_personal_report`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_personal_report)

Chạy một ví dụ

```sh
node check.mjs local_personal_report
```

Trường cần kiểm tra · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Số lượng `/comparison/stable` → `5`
- Số lượng `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Dòng dữ liệu gốc 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Khảo sát lá số

### 09 · Những phút nào khớp cả bốn trụ?

Trong 181 phút từ 08:30 đến hết 11:30 có 120 phút khớp. Tính từ 0, các vị trí 30 đến 149 ứng với 09:00 đến hết 10:59.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_reverse_pillars)

Chạy một ví dụ

```sh
node check.mjs local_reverse_pillars
```

Trường cần kiểm tra · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Dòng dữ liệu gốc 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Mệnh và Thân có cùng cung không?

Cả hai có chỉ số 4. Mảng bắt đầu từ 0 nên phần tử thứ năm cho biết chi Ngọ (午) và chính tinh Thất Sát (七殺).

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_ziwei_palaces)

Chạy một ví dụ

```sh
node check.mjs local_ziwei_palaces
```

Trường cần kiểm tra · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Dòng dữ liệu gốc 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Đổi cách chia nhà có làm sao Kim di chuyển không?

Kinh độ của sao Kim giữ nguyên. Hệ nguyên cung đặt sao Kim ở nhà 3, hệ nhà đều ở nhà 2 vì điểm bắt đầu nhà thứ nhất khác nhau.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_compare_houses)

Chạy một ví dụ

```sh
node check.mjs local_compare_houses
```

Trường cần kiểm tra · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Dòng dữ liệu gốc 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Vận hạn và thời gian

### 12 · Vì sao năm 2002 được chia thành ba đoạn?

Lưu niên chuyển từ 辛巳 sang 壬午 trước khi đại vận 癸未 đầu tiên bắt đầu. Hai mốc này chia năm thành ba đoạn để đối chiếu.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_luck_cycle)

Chạy một ví dụ

```sh
node check.mjs local_luck_cycle
```

Trường cần kiểm tra · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Số lượng `/study/bazi/segments` → `3`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Đọc lưu nguyệt ngày 08/08/2025 ở đâu?

Ở tuổi mụ 31, lưu nguyệt có chỉ số 9 và can chi 癸未. Hãy đọc can chi này riêng với cung cùng chỉ số trên lá số gốc.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_ziwei_timing)

Chạy một ví dụ

```sh
node check.mjs local_ziwei_timing
```

Trường cần kiểm tra · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Mặt Trời đang tiến gần vị trí sao Mộc lúc sinh không?

Có. Mặt Trời đã nằm trong dung sai của góc trùng tụ. Trạng thái applying cho biết khoảng cách góc vẫn đang giảm.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_transit_aspects)

Chạy một ví dụ

```sh
node check.mjs local_transit_aspects
```

Trường cần kiểm tra · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Khi giờ sinh lệch bốn tiếng, kết quả nào vẫn giống nhau?

Hai giờ 09:37 và 13:37 cho tứ trụ và chỉ số lưu nguyệt khác nhau. Đại vận đầu tiên và góc chiếu đã chọn vẫn trùng nhau.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_timing_report)

Chạy một ví dụ

```sh
node check.mjs local_timing_report
```

Trường cần kiểm tra · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Có tương tác nào cần cả đại vận và lưu niên không?

Trong chín tương tác từ sáu vị trí, có một tương tác dùng cả hai, ở chỉ số 5. Các chi trùng tên vẫn được tính riêng theo vị trí.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_branch_interactions)

Chạy một ví dụ

```sh
node check.mjs local_branch_interactions
```

Trường cần kiểm tra · `result.structuredContent`

- Số lượng `/study/branchStudy/supplied` → `6`
- Số lượng `/study/branchStudy/interactions` → `9`
- Số lượng `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Từng giây có thể làm đổi lúc khởi vận không?

Trong 60 giây của phút 09:37, bốn trụ không đổi nhưng có 60 thời điểm khởi vận khác nhau. Biết đến phút vẫn chưa đủ để chọn một thời điểm.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_bazi_seconds)

Chạy một ví dụ

```sh
node check.mjs local_bazi_seconds
```

Trường cần kiểm tra · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Dòng dữ liệu gốc 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Chưa rõ giờ sinh

### 18 · Nếu chỉ biết sinh từ 15:00 đến 15:09, câu nào ổn định?

Gợi ý thay đổi lúc 15:03 và 15:06. Câu hỏi cuối có một cách diễn đạt với mười nhóm căn cứ khác nhau. Tần suất hay thời lượng không xác định giờ sinh.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/vi/local-tools/#local_birth_time_report)

Chạy một ví dụ

```sh
node check.mjs local_birth_time_report
```

Trường cần kiểm tra · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Yêu cầu

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

Lệnh tối thiểu

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Dòng dữ liệu gốc 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Tệp chạy lại · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Cách trích dẫn

Khi trích dẫn, ghi tên công cụ, dòng dữ liệu có phiên bản và các trường đã dùng. Khi so sánh, ghi cả múi giờ và mốc đổi ngày. Gói tải về có phiên bản 1.0.0. Máy chủ trả về phiên bản 1.5.0 của ứng dụng dùng chung.

[Nguồn và giấy phép](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Phương pháp](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Hướng dẫn công cụ · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Tệp chạy lại · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Hướng dẫn lập trình](https://fatepal.ai/vi/developers) · [Bộ dữ liệu](https://prcrecluse.github.io/fatepal/vi/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Ngôn ngữ

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
