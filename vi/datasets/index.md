# Nên dùng bộ dữ liệu FatePal nào cho câu hỏi của bạn?

So sánh bảy bộ dữ liệu mở về Bát tự, Tử Vi Đẩu Số và chiêm tinh học phương Tây. Bạn có thể kiểm tra từng dòng cụ thể trước khi tải cả bảng.

Chọn phép tính cần kiểm tra, xem các dòng dữ liệu gốc rồi chạy lại ví dụ bằng Python hoặc Hugging Face Datasets. Tất cả ví dụ đều dùng dữ liệu giả lập.

[Chọn bộ dữ liệu](https://prcrecluse.github.io/fatepal/vi/datasets/) · [Mã nguồn](https://github.com/PRCrecluse/fatepal) · [Tải thông tin tham chiếu của tất cả các bảng](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Bản cũ gồm 6 bộ dữ liệu](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 bộ dữ liệu · 15 bảng thuộc tập test · 1.990.194 dòng trên tất cả các bảng

Một lá số có thể được dùng lại ở nhiều bảng. Tổng số dòng vẫn tính cả những lần lặp này. Dữ liệu dùng để kiểm thử phần mềm, không cho biết dự đoán có chính xác hay không.

[Từ một lá số, làm sao tra lại mười bảng gốc?](https://prcrecluse.github.io/fatepal/vi/case-rows/) · FPX-025-B

FatePal Pillar Index · [Tra ngược ngày giờ theo Tứ trụ, 1900–2099 · 120° Đông · UTC+08:00 · Không dùng giờ mùa hè](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Kiểm tra 5 dòng trong bảng gốc](https://prcrecluse.github.io/fatepal/vi/datasets/#intervals)

## Tìm theo câu hỏi

- [Nếu tính ngày mới từ 23:00 thì lá số thay đổi thế nào?](https://prcrecluse.github.io/fatepal/vi/datasets/#pairs) · `pairs`
- [Nếu chỉ nhập ba trụ thì chương trình có chấp nhận không?](https://prcrecluse.github.io/fatepal/vi/datasets/#checks) · `checks`
- [Nếu ghi theo từng phút, một khoảng giờ có bao nhiêu lượt quan sát?](https://prcrecluse.github.io/fatepal/vi/datasets/#windows) · `windows`
- [Ở New York, đồng hồ chỉ 01:30 hai lần. Dòng này ghi lần nào?](https://prcrecluse.github.io/fatepal/vi/datasets/#observations) · `observations`
- [Vì sao đã lập được lá số mà vẫn thiếu thời điểm khởi vận?](https://prcrecluse.github.io/fatepal/vi/datasets/#inputs) · `inputs`
- [Có bao nhiêu lá số chưa thể kết luận về cách Chính Quan?](https://prcrecluse.github.io/fatepal/vi/datasets/#rules) · `rules`
- [Đổi mốc sang ngày mới có làm thay đổi kết quả xét cách cục không?](https://prcrecluse.github.io/fatepal/vi/datasets/#evaluations) · `evaluations`
- [Vì sao hai lượt tra ngược trong 21 phút lại có tổng cộng 41 kết quả khớp?](https://prcrecluse.github.io/fatepal/vi/datasets/#pillar_reverse) · `pillar_reverse`
- [Cung vô chính diệu có thể có sao hóa ngay tại cung đó không?](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Đổi hệ nhà, vì sao vị trí của sao Thổ chuyển từ nhà 7 sang nhà 6?](https://prcrecluse.github.io/fatepal/vi/datasets/#house_placements) · `house_placements`
- [Chỉ nhìn vào năm có thể chọn nhầm đại vận không?](https://prcrecluse.github.io/fatepal/vi/datasets/#endpoints) · `endpoints`
- [Vì sao sinh muộn một giây mà giờ khởi vận lại sớm gần một giờ?](https://prcrecluse.github.io/fatepal/vi/datasets/#birth_seconds) · `birth_seconds`
- [Từ lá số gốc sang lưu nguyệt, cùng một sao có thể hóa khác đi không?](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_layers) · `ziwei_layers`
- [Góc chiếu của sao Kim có nằm trong giới hạn sai lệch 6° không?](https://prcrecluse.github.io/fatepal/vi/datasets/#transit_aspects) · `transit_aspects`
- [Mỗi cách tính đều cho 123 phút. Có bao nhiêu phút trùng nhau?](https://prcrecluse.github.io/fatepal/vi/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · Các cặp lá số

Phiên bản `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Nếu tính ngày mới từ 23:00 thì lá số thay đổi thế nào?

Trong FPX-001, giờ sinh được giữ ở 23:55. Khi đổi mốc sang ngày mới, cả trụ ngày và ngày dùng để an sao Tử Vi đều thay đổi.

Một cặp lá số chỉ khác nhau ở một thiết lập.

[pairs](https://prcrecluse.github.io/fatepal/vi/datasets/#pairs) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Tệp · `fatepal-chart-pairs/test.parquet`
- Số dòng 168 · Tập con `test` · Cấu hình `default`
- Trường tra cứu · `id`
- Tên cột · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Điểm cần lưu ý** · Hãy đối chiếu cả hai lá số và các thiết lập trước khi kết luận khác biệt là do cách tính giờ.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · Kiểm tra dữ liệu tứ trụ

Phiên bản `1.0.0` · [MIT](https://opensource.org/license/mit) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Nếu chỉ nhập ba trụ thì chương trình có chấp nhận không?

FP-013 chỉ có ba trụ. Chuỗi nhập vào sai định dạng nên chương trình dừng trước bước kiểm tra trụ tháng và trụ giờ.

Một chuỗi ký tự đầu vào và kết quả kiểm tra.

[checks](https://prcrecluse.github.io/fatepal/vi/datasets/#checks) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Tệp · `fatepal-four-pillars-checks/test.parquet`
- Số dòng 48 · Tập con `test` · Cấu hình `default`
- Trường tra cứu · `id`
- Tên cột · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Điểm cần lưu ý** · Phân biệt bước bị bỏ qua với bước đã chạy và phát hiện lỗi.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · Khoảng giờ sinh

Phiên bản `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### Nếu ghi theo từng phút, một khoảng giờ có bao nhiêu lượt quan sát?

FPW-003 có 21 mốc phút theo giờ New York. Khi đồng hồ được chỉnh lùi, mỗi mốc xuất hiện hai lần nên có 42 dòng quan sát.

Một khoảng giờ địa phương kèm thiết lập tính toán và kết quả tổng hợp.

[windows](https://prcrecluse.github.io/fatepal/vi/datasets/#windows) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Tệp · `fatepal-birth-time-windows/windows.parquet`
- Số dòng 17 · Tập con `test` · Cấu hình `windows`
- Trường tra cứu · `id`
- Tên cột · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Điểm cần lưu ý** · Đếm riêng số mốc phút trên đồng hồ địa phương và số thời điểm phân biệt theo UTC.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Ở New York, đồng hồ chỉ 01:30 hai lần. Dòng này ghi lần nào?

Trong FPW-003, lần đầu đồng hồ chỉ 01:30 ứng với 05:30 UTC, lần sau ứng với 06:30 UTC.

Một lần xuất hiện của một mốc phút địa phương, kèm độ lệch so với UTC.

[observations](https://prcrecluse.github.io/fatepal/vi/datasets/#observations) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Tệp · `fatepal-birth-time-windows/observations.parquet`
- Số dòng 1.841 · Tập con `test` · Cấu hình `observations`
- Trường tra cứu · `case + row`
- Tên cột · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Dòng 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Điểm cần lưu ý** · Khi nhóm theo giờ địa phương, hãy giữ cả độ lệch so với UTC và số thứ tự lần xuất hiện.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · Quy tắc xét cách cục và căn cứ đối chiếu

Phiên bản `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Vì sao đã lập được lá số mà vẫn thiếu thời điểm khởi vận?

Trong FPX-049, giờ lập lá số cho trụ tháng Mậu Tuất (戊戌). Thời điểm sinh đã qua mốc giao tiết nên cho Kỷ Hợi (己亥). Chương trình không trả về thời điểm khởi vận.

Dữ liệu đầu vào của một lá số trong cặp, kèm hai mốc giờ dùng để tính.

[inputs](https://prcrecluse.github.io/fatepal/vi/datasets/#inputs) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Tệp · `fatepal-rule-evidence/inputs.parquet`
- Số dòng 336 · Tập con `test` · Cấu hình `inputs`
- Trường tra cứu · `id + side`
- Tên cột · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Dòng 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Điểm cần lưu ý** · Khi thiếu thời điểm khởi vận, hãy đọc lý do trong trường onset_reason trước khi kết luận là không có kết quả.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Có bao nhiêu lá số chưa thể kết luận về cách Chính Quan?

Theo quy tắc xét cách Chính Quan (正官格) trong Bát tự, có 12 lá số đạt điều kiện, 320 lá số không đạt và 4 lá số chưa thể kết luận.

Một quy tắc xét cách cục, kèm số liệu tổng hợp trên toàn bộ lá số đầu vào.

[rules](https://prcrecluse.github.io/fatepal/vi/datasets/#rules) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Tệp · `fatepal-rule-evidence/rules.parquet`
- Số dòng 147 · Tập con `test` · Cấu hình `rules`
- Trường tra cứu · `system + rule`
- Tên cột · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Điểm cần lưu ý** · Đây là số liệu của các trường hợp được chọn để kiểm thử. Không thể dùng chúng để ước tính mức độ phổ biến của cách cục này.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Đổi mốc sang ngày mới có làm thay đổi kết quả xét cách cục không?

Trong FPX-001, lá số A thỏa điều kiện của cách Thương Quan (傷官格), còn lá số B nằm ngoài các điều kiện đó.

Kết quả áp dụng một quy tắc cho một lá số trong cặp.

[evaluations](https://prcrecluse.github.io/fatepal/vi/datasets/#evaluations) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Tệp · `fatepal-rule-evidence/evaluations.parquet`
- Số dòng 49.392 · Tập con `test` · Cấu hình `evaluations`
- Trường tra cứu · `id + side + system + rule`
- Tên cột · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Dòng 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Điểm cần lưu ý** · Cùng một thay đổi được ghi ở cả hai phía. Với mỗi cặp lá số và mỗi quy tắc, chỉ đếm thay đổi đó một lần.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · Tra ngược giờ, đối chiếu cung và nhà

Phiên bản `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Vì sao hai lượt tra ngược trong 21 phút lại có tổng cộng 41 kết quả khớp?

FPW-004.1 khớp với 20 mốc phút địa phương, còn FPW-004.2 khớp với 21 mốc. Hai lượt tra bao quát 42 thời điểm theo UTC.

Một lượt tra ngược với tứ trụ cần tìm và khoảng giờ đã chọn.

[pillar_reverse](https://prcrecluse.github.io/fatepal/vi/datasets/#pillar_reverse) · [Mở chương trình tương ứng](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Tệp · `fatepal-chart-studies/pillar_reverse.parquet`
- Số dòng 73 · Tập con `test` · Cấu hình `pillar_reverse`
- Trường tra cứu · `id`
- Tên cột · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Dòng 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Điểm cần lưu ý** · Một mốc phút địa phương có thể khớp với cả hai tứ trụ. Cộng hai số đếm sẽ tính trùng một số mốc phút.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Cung vô chính diệu có thể có sao hóa ngay tại cung đó không?

Cung Phu Thê của FPX-002-B và FPX-020-B đều mượn chính tinh từ cung đối diện. Chỉ lá số thứ hai có sao hóa ngay tại cung Phu Thê.

Một cung và nguồn sao dùng để luận cung đó.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_borrowing) · [Mở chương trình tương ứng](https://prcrecluse.github.io/fatepal/vi/palaces/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Tệp · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Số dòng 1.500 · Tập con `test` · Cấu hình `ziwei_borrowing`
- Trường tra cứu · `chart_id + palace_index`
- Tên cột · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Dòng 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Điểm cần lưu ý** · Khi đối chiếu, hãy tách rõ cung đang xét và cung đối diện cho mượn chính tinh.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Đổi hệ nhà, vì sao vị trí của sao Thổ chuyển từ nhà 7 sang nhà 6?

Trong FPX-051-A, sao Thổ ở nhà 7 theo hệ toàn cung. Theo hệ nhà chia đều, sao Thổ ở nhà 6, ngay trước đỉnh nhà kế tiếp.

Vị trí của một thiên thể trên cùng lá số theo hai hệ nhà.

[house_placements](https://prcrecluse.github.io/fatepal/vi/datasets/#house_placements) · [Mở chương trình tương ứng](https://prcrecluse.github.io/fatepal/vi/houses/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Tệp · `fatepal-chart-studies/house_placements.parquet`
- Số dòng 2.880 · Tập con `test` · Cấu hình `house_placements`
- Trường tra cứu · `chart_id + body`
- Tên cột · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Điểm cần lưu ý** · Dùng kinh độ hoàng đạo chưa làm tròn để kiểm tra thiên thể đã vượt qua đỉnh nhà hay chưa.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · Đại vận, các tầng hạn và quá cảnh

Phiên bản `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Các bảng Timing cùng dùng mốc 12:00 ngày 9 tháng 8 năm 2025 (UTC+08:00). Chỉ bảng đối chiếu từng giây mới thay đổi phần giây của giờ sinh.

### Chỉ nhìn vào năm có thể chọn nhầm đại vận không?

Với FPX-103-A, bảng tra theo năm cho đại vận thứ 2. Nếu xét đúng thời điểm giao vận thì tại mốc đối chiếu, lá số vẫn ở đại vận thứ 1.

Kết quả đối chiếu ngày giờ sinh của một trường hợp với mốc thời gian chung.

[endpoints](https://prcrecluse.github.io/fatepal/vi/datasets/#endpoints) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Tệp · `fatepal-timing/endpoints.parquet`
- Số dòng 336 · Tập con `test` · Cấu hình `endpoints`
- Trường tra cứu · `endpoint_id`
- Tên cột · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**[Dòng 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Điểm cần lưu ý** · Năm bắt đầu chưa cho biết tháng, ngày và giờ giao vận.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Vì sao sinh muộn một giây mà giờ khởi vận lại sớm gần một giờ?

Với FPX-002-A, khi đổi phần giây của giờ sinh từ 10 sang 11, thời điểm khởi vận chuyển từ 20:08:10 về 19:08:11 cùng ngày.

Kết quả ứng với một giây cụ thể trong phút sinh đã ghi.

[birth_seconds](https://prcrecluse.github.io/fatepal/vi/datasets/#birth_seconds) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Tệp · `fatepal-timing/birth_seconds.parquet`
- Số dòng 20.160 · Tập con `test` · Cấu hình `birth_seconds`
- Trường tra cứu · `endpoint_id + second`
- Tên cột · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**[Dòng 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Dòng 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Điểm cần lưu ý** · Phép quy đổi bỏ phần dư dưới 30 giây. Bản thân giờ sinh dùng làm mốc tính cũng tiến thêm một giây.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Từ lá số gốc sang lưu nguyệt, cùng một sao có thể hóa khác đi không?

Trong FPX-002-A, Vũ Khúc (武曲) hóa Quyền (權) trên lá số gốc và hóa Khoa (科) ở tầng lưu nguyệt.

Một lần hóa của một sao ở tầng đang xét trên lá số Tử Vi.

[ziwei_layers](https://prcrecluse.github.io/fatepal/vi/datasets/#ziwei_layers) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Tệp · `fatepal-timing/ziwei_layers.parquet`
- Số dòng 6.720 · Tập con `test` · Cấu hình `ziwei_layers`
- Trường tra cứu · `endpoint_id + layer + mark`
- Tên cột · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**[Dòng 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Dòng 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Điểm cần lưu ý** · Khi so sánh tên cung, hãy ghi cả tên sao và tầng đang xét.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Góc chiếu của sao Kim có nằm trong giới hạn sai lệch 6° không?

Với sao Kim quá cảnh và sao Thổ trên lá số gốc, độ lệch ở FPX-082-B vừa dưới ngưỡng, còn ở FPX-034-A vừa trên ngưỡng. Làm tròn thì cả hai đều hiện 6,000°.

Một thiên thể quá cảnh ghép với một điểm cố định trên lá số gốc.

[transit_aspects](https://prcrecluse.github.io/fatepal/vi/datasets/#transit_aspects) · [Mở chương trình tương ứng (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Tệp · `fatepal-timing/transit_aspects.parquet`
- Số dòng 40.320 · Tập con `test` · Cấu hình `transit_aspects`
- Trường tra cứu · `endpoint_id + transit + natal`
- Tên cột · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**[Dòng 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Dòng 7.944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Điểm cần lưu ý** · Hãy so sánh độ lệch chưa làm tròn với giới hạn trước khi định dạng để hiển thị. Giá trị đúng bằng giới hạn vẫn được tính.

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · Tra ngược Tứ trụ theo từng phút

Phiên bản `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Xem giải thích các trường](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Mã nguồn](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Tải tệp ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Mỗi cách tính đều cho 123 phút. Có bao nhiêu phút trùng nhau?

Với 甲辰 丁卯 戊戌 庚申, cả giờ dân dụng và giờ Mặt Trời thực đều cho 123 phút khớp. Có 112 phút trùng nhau nên khi gộp lại và loại trùng, ta được 134 phút.

Một khoảng thời gian liên tục mà Tứ trụ của từng cách trong bốn cách tính đều giữ nguyên.

[intervals](https://prcrecluse.github.io/fatepal/vi/datasets/#intervals) · [Mở chương trình tương ứng](https://prcrecluse.github.io/fatepal/vi/pillar-index/#qingming) · [Sổ tay Jupyter](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Tệp · `fatepal-pillar-index/intervals.parquet`
- Số dòng 1.866.256 · Tập con `test` · Cấu hình `intervals`
- Trường tra cứu · `start`
- Tên cột · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### So sánh hai cách tính giờ

1900–2099 · 120° Đông · UTC+08:00 · Đổi ngày lúc 23:00 · Không áp dụng giờ mùa hè

Biểu đồ dùng giờ dân dụng và tính cả phút đầu lẫn phút cuối hiển thị.

| So sánh hai cách tính giờ | 2024-04-04 | 2084-03-20 | phút |
| --- | --- | --- | ---: |
| Giờ dân dụng | 15:00–15:02 | 15:00–16:59 | 123 |
| Giờ Mặt Trời thực | 15:03–15:05 | 15:08–17:07 | 123 |
| Khớp cả hai | — | 15:08–16:59 | 112 |
| Khớp ít nhất một | 15:00–15:05 | 15:00–17:07 | 134 |
| Chỉ khớp một | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Ngày 04/04/2024, hai khoảng 3 phút nối tiếp nhau và không trùng phút nào. Ngày 20/03/2084, cả hai cách đều khớp từ 15:08 đến hết 16:59, tổng cộng 112 phút.

[So sánh hai cách tính giờ · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Chỉ một số trường được hiển thị. Các dòng được đánh số từ 1 theo thứ tự trong tệp Parquet đã phát hành.

**Dòng 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Dòng 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Dòng 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Dòng 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Dòng 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Điểm cần lưu ý** · Bảng gốc tính cả phút bắt đầu start và bỏ phút kết thúc stop. Ngày 20/03/2084, trụ giờ theo giờ dân dụng đổi lúc 17:00, còn theo giờ Mặt Trời thực thì vẫn khớp đến hết 17:07.

[Vì sao có hai khoảng cùng dài 14 phút nhưng không trùng phút nào?](https://prcrecluse.github.io/fatepal/vi/pillar-index/#apart) · [Phương pháp và dữ liệu](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Chạy lại ví dụ

Giải nén tệp ZIP rồi mở thư mục chứa tệp Parquet đã chọn. Chạy đoạn mã sau trong môi trường Python đã cài gói datasets. Mã đọc tệp trên máy và đánh chỉ số dòng từ 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## Cách nối các bảng

Trong Rule Evidence, giá trị của trường side được viết thường. Hãy đổi sang chữ hoa trước khi nối với Timing. Với Chart Studies, hãy tách từng phần tử trong aliases thành một dòng riêng trước khi nối. Birth Time Windows dùng hệ thống ID riêng.

## Nguồn và điều kiện sử dụng lại

Dùng SHA256SUMS để kiểm tra gói tải về trước khi chạy mã. Đọc cả các thông báo về tài liệu của bên thứ ba.

Khi trích dẫn, hãy ghi tên bộ dữ liệu, phiên bản, cấu hình, mã định danh dòng và nguồn gốc. Với kết quả liên quan đến thời gian, hãy ghi thêm múi giờ và các thiết lập dùng để tính.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Mã nguồn](https://github.com/PRCrecluse/fatepal)
