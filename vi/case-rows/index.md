# Tra từng dòng tạo nên lá số · FatePal

Chọn A hoặc B trong một cặp ví dụ giả lập. Xem cùng một đầu vào được dùng trong Bát tự, Tử vi Đẩu số và chiêm tinh phương Tây ra sao, rồi trích dẫn đúng dòng trong tệp Parquet.

[Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/) · [Chọn bộ dữ liệu](https://prcrecluse.github.io/fatepal/vi/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Mười bảng dữ liệu gốc · FPX-025-B

Tra bảng đầu vào bằng mã cặp và A hoặc B, bảng thời gian bằng mã đầy đủ có đuôi A hoặc B. Tra riêng aliases của bảng cung và bảng nhà. Ghép định nghĩa quy tắc với kết quả theo system và rule.

Phạm vi bao gồm cả hai đầu. Python đếm vị trí từ 0, hướng dẫn dữ liệu đếm số dòng từ 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-025-B) · [Mở lá số (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Xem chi tiết thời gian (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Giờ địa phương · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Giờ lập Bát tự · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Trường tra cứu | Vị trí đếm từ 0 | Số dòng đếm từ 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/vi/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/vi/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/vi/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/vi/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/vi/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/vi/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/vi/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/vi/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Bốn ví dụ dễ đọc nhầm

### Vì sao một đầu vào có hai mã lá số?

Tìm FPX-025-B trong aliases của từng bảng. Bảng cung Tử vi dùng FPX-001-A ở vị trí 0–11. Bảng nhà dùng FPX-025-A ở 240–249. Chỉ 88 trong 336 đầu vào khớp trực tiếp với chart_id ở cả hai bảng. Khi tách riêng danh sách bí danh của từng bảng, ta tìm đủ 336 đầu vào.

[FPX-025-B](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-025-B)

### Hai bản tóm tắt giống nhau có thể che mất sao đổi cung không?

Với FPX-022, chuyển mốc đổi ngày từ nửa đêm sang 23 giờ khiến ngày lập lá số Tử vi chuyển từ 4 sang 5 tháng 10 năm 2020. Hai bản tóm tắt trong bảng thời gian có cùng chính tinh. Tuy vậy, bốn tạp diệu đổi chỗ, ảnh hưởng đến bảy cung. Ân Quang (恩光) chuyển từ 僕役 ở vị trí 504 sang 遷移 ở 517. Bản tóm tắt phân biệt được 124 lá số, bảng cung phân biệt được 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-022-B)

### Đồng hồ nào nhanh hơn một giây?

Giờ ghi nhận của FPX-026-B là 03:04. Ở vị trí 51 trong inputs, giờ lập Bát tự là 02:57:15 và giờ lập Tử vi là 02:57:16. Giá trị 1 của clock_delta_seconds đo chênh lệch giữa hai giờ này. Có 11 đầu vào cùng mức chênh lệch.

[FPX-026-B](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-026-B)

### Có nên coi giờ khởi vận bị thiếu là số 0?

Ngày 7 tháng 11 năm 2021 ở New York có hai lần 01:30. Với FPX-049, cả 05:30 và 06:30 UTC đều cho trụ tháng mâu thuẫn giữa 戊戌 và 己亥. Hãy để trống giờ khởi vận. Bốn đầu vào của FPX-049 và FPX-053 có tổng cộng 240 mẫu theo giây chưa thể tính.

[FPX-049-B](https://prcrecluse.github.io/fatepal/vi/case-rows/#FPX-049-B)

## Tra lại trên máy của bạn

Giải nén bộ công cụ và cài PyArrow. Đặt bốn tệp ZIP gốc vào archives rồi chạy các lệnh sau tại thư mục gốc của bộ công cụ. Có thể dùng --data để chỉ thư mục cha của các bộ dữ liệu đã giải nén.

[Bộ công cụ ngoại tuyến](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Dùng SHA256SUMS để kiểm tra gói tải về trước khi chạy mã. Đọc cả các thông báo về tài liệu của bên thứ ba.

## Nguồn và điều kiện sử dụng lại

168 cặp dùng chung các định nghĩa quy tắc và dòng lá số. Mười bảng có 121.959 dòng gốc với 174.384 lượt tham chiếu tính cả lần dùng lại. Dữ liệu giả lập chỉ giúp kiểm tra cách tính, không xác nhận độ chính xác của dự đoán.

Nhóm đóng góp cho FatePal lập bảng đối chiếu từ các nguồn được liệt kê. Phần mềm dùng giấy phép MIT, bảng dẫn xuất dùng CC BY 4.0.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
