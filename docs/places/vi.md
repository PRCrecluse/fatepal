# Ở TP.HCM, chênh 15 phút có thể làm đổi cung Mọc không?

[Các ví dụ theo địa điểm](README.md) · [Công cụ tiếng Việt](https://fatepal.ai/vi/tools) · [Mã tính toán](../../examples/places.mjs)

**Có. Trong ví dụ này, điểm Mọc đi qua mốc 240°, từ Bọ Cạp sang Nhân Mã.** Hai mốc giờ vẫn thuộc giờ Tý nên trụ giờ không đổi. Nếu chỉ xem tên cung mà bỏ qua số độ, bạn sẽ khó nhận ra vị trí của ranh giới.

## Giữ nguyên tọa độ và múi giờ

Dữ liệu giả lập cho ngày 29 tháng 2 năm 2024 dùng múi giờ `Asia/Ho_Chi_Minh`, UTC+07:00, kinh độ 106,6297° Đông và vĩ độ 10,8231° Bắc. Ngày mới bắt đầu lúc 00:00. Cả hai lần tính đều dùng giờ dân dụng, không hiệu chỉnh theo giờ Mặt Trời thực.

| Đại lượng | A · 23:22 | B · 23:37 |
| --- | --- | --- |
| Giờ UTC cùng ngày | 16:22 | 16:37 |
| Kinh độ hoàng đạo của điểm Mọc | 239,3236° | 242,7774° |
| Cung Mọc | Bọ Cạp | Nhân Mã |
| Trụ ngày | Quý Hợi (癸亥) | Quý Hợi (癸亥) |
| Trụ giờ | Giáp Tý (甲子) | Giáp Tý (甲子) |

Trong Bát tự, Nhật chủ là thiên can của trụ ngày. Hai lần tính đều cho kết quả Quý. Bạn có thể [tra Nhật chủ](https://fatepal.ai/vi/explore/day-master) để kiểm tra cách đọc trụ ngày.

## Tính lại

Sau khi [cài đặt](README.md#run), chạy lệnh sau tại thư mục gốc của dự án.

```sh
node examples/places.mjs vi
```

So sánh hai trường `ascendant` và `ascendantSign`. Tệp JSON dùng dấu chấm thập phân. Trong [nhóm 24 cặp thử nghiệm khác](https://prcrecluse.github.io/fatepal/data/#FPX-099-note), cả 24 cặp đều đổi số độ nhưng chỉ 5 cặp đổi cung.

FatePal tạo các ví dụ để kiểm tra phần mềm. Các con số trên không cho biết xác suất đổi cung của một người bất kỳ hay độ chính xác của lời dự đoán. [Nguồn và giấy phép](../../NOTICE.md)
