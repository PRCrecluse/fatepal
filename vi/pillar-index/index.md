# Ngày giờ nào khớp với bốn trụ này?

Tra từng phút khớp với Bát tự ở kinh độ 120° Đông, UTC+08:00. So sánh giờ mặt trời thật với giờ đồng hồ và hai mốc đổi ngày lúc 23 giờ hoặc nửa đêm.

120° Đông · UTC+08:00 · Không dùng giờ mùa hè

[Tìm khoảng giờ khớp](https://prcrecluse.github.io/fatepal/vi/pillar-index/)

[Thanh minh · 3 phút](https://prcrecluse.github.io/fatepal/vi/pillar-index/#qingming) · [Lập xuân · 1 phút](https://prcrecluse.github.io/fatepal/vi/pillar-index/#lichun) · [Giờ Tý muộn](https://prcrecluse.github.io/fatepal/vi/pillar-index/#zi) · [Tháng 6 · 2 giờ](https://prcrecluse.github.io/fatepal/vi/pillar-index/#june) · [Hai khoảng 14 phút](https://prcrecluse.github.io/fatepal/vi/pillar-index/#apart)

Đối chiếu · 2024-04-04

## Vì sao ngày 4 tháng 4 năm 2024 chỉ có ba phút khớp?

**甲辰 丁卯 戊戌 庚申** · Giờ mặt trời thật · 23:00

- 2024-04-04 15:03 – 15:05 · 3 phút
- 2084-03-20 15:08 – 17:07 · 120 phút

Hiển thị giờ đồng hồ, tính cả phút đầu và phút cuối.

Theo lịch này, tiết Thanh minh bắt đầu lúc 15:02:17. Khi đồng hồ chỉ 15:03, giờ mặt trời thật là 15:00:07. Đã sang giờ Thân nhưng trụ tháng vẫn là 丁卯. Lúc 15:05, giờ mặt trời thật là 15:02:07, còn 10 giây mới giao tiết. Đến 15:06, trụ tháng đổi thành 戊辰. Bốn trụ này lặp lại vào ngày 20 tháng 3 năm 2084.

| Đồng hồ | Mặt trời thật | Trụ tháng đã chỉnh | Trụ giờ đã chỉnh |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## Lấy mẫu 12 lần mỗi ngày bỏ sót những gì?

Từ ngày 1 tháng 1 năm 1900 đến ngày 22 tháng 11 năm 2026, chúng tôi đối chiếu dữ liệu mở của OpenFate ở 120° Đông, đổi ngày lúc 23 giờ mặt trời thật. Có 402.736 bộ Tứ trụ khác nhau tại 556.164 thời điểm mẫu. Kiểm tra đủ 66.739.680 phút cho 403.429 bộ. Trong 693 bộ bổ sung, 692 bộ nằm sát lúc giao tiết và một bộ ở cuối kỳ đối chiếu. Phép so sánh chỉ xét độ bao phủ của lịch lấy mẫu.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 khoảng bổ sung](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Vì sao có hai khoảng cùng dài 14 phút nhưng không trùng phút nào?

Ngày 08/11/1921, 辛酉 己亥 乙亥 己卯 khớp từ 06:30 đến 06:43 theo giờ Mặt Trời thực và từ 06:46 đến 06:59 theo giờ dân dụng. Mỗi khoảng dài 14 phút và cách nhau 2 phút.

Nếu đổi ngày lúc 23:00, trong chỉ mục 1900–2099 có 497.270 tổ hợp Tứ trụ cho cùng số phút theo hai cách tính. Chỉ 6.533 tổ hợp trong số đó trùng khớp cả về từng thời điểm.

[Hai khoảng 14 phút](https://prcrecluse.github.io/fatepal/vi/pillar-index/#apart) · [Phương pháp và dữ liệu](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Mỗi cách tính đều cho 123 phút. Có bao nhiêu phút trùng nhau?

Với 甲辰 丁卯 戊戌 庚申, cả giờ dân dụng và giờ Mặt Trời thực đều cho 123 phút khớp. Có 112 phút trùng nhau nên khi gộp lại và loại trùng, ta được 134 phút.

[Kiểm tra 5 dòng trong bảng gốc](https://prcrecluse.github.io/fatepal/vi/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Bốn trụ có xác định được giờ sinh không?

Cùng một bộ Tứ trụ có thể xuất hiện lại sau vài chục năm. Tra cứu này cố định độ lệch giờ và lấy giây thứ 0 mỗi phút. Mốc giao tiết được đối chiếu theo cách tính giờ đã chọn. Kinh độ khác, thay đổi múi giờ trong lịch sử và diễn biến trong một phút cần phép tính riêng. Kết quả không xác nhận danh tính hay giờ sinh thực tế.

[Đối chiếu giờ sinh trên FatePal](https://fatepal.ai/vi/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Bốn thiết lập dùng chung bảng 1.866.256 dòng cho 105.190.560 phút. Khi xét một cột, hãy gộp các khoảng khớp liền nhau trước khi đếm.

- [Tải bảng dữ liệu](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Mã nguồn và kiểm thử](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 khoảng bổ sung](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Nguồn và giấy phép](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Địa điểm khác](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
