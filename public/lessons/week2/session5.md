# Session 5: File I/O — Đọc/Ghi Tệp, CSV/JSON, Đường dẫn & Lỗi thường gặp

## 🌟 Bối cảnh
Trong SMS, dữ liệu đến từ **file CSV** (import đầu vào) và cần xuất ra **CSV/JSON** (báo cáo/trao đổi).  
Buổi 5 giúp bạn đọc/ghi file an toàn, xử lý encoding, hiểu `pathlib`, và tránh các lỗi thường gặp.

---

## 🎯 Mục tiêu
- Dùng `with open(...)` và context manager để đọc/ghi file an toàn.
- Đọc CSV bằng `csv.DictReader`, ghi CSV bằng `csv.DictWriter`.
- Ghi/đọc JSON với `json.dump`/`json.load`.
- Sử dụng `pathlib` để quản lý đường dẫn tương thích mọi HĐH.
- Bắt và xử lý lỗi phổ biến: `FileNotFoundError`, `UnicodeDecodeError`, lỗi newline.

---

## 🧠 Kiến thức

### 1) `pathlib` — đường dẫn “xịn”
```python
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
print(DATA / "students.csv")  # nối đường dẫn an toàn
```

### 2) Đọc/Ghi file text
```python
p = DATA / "notes.txt"
with open(p, "w", encoding="utf-8") as f:
    f.write("Xin chào!\n")

with open(p, encoding="utf-8") as f:
    content = f.read()
```

### 3) CSV — `csv.DictReader`/`csv.DictWriter`
```python
import csv
with open(DATA/"students.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))  # mỗi dòng là dict
# Ghi lại
with open(DATA/"students_out.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=rows[0].keys())
    writer.writeheader()
    writer.writerows(rows)
```

### 4) JSON — `json.dump`/`json.load`
```python
import json
with open(DATA/"students.json", "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)
with open(DATA/"students.json", encoding="utf-8") as f:
    restored = json.load(f)
```

### 5) Lỗi thường gặp
- **FileNotFoundError**: sai đường dẫn → dùng `Path.exists()`, `try/except`.
- **UnicodeDecodeError**: file không phải UTF-8 → chỉ định `encoding`, thử `errors="ignore"` (cân nhắc).
- **CSV newline**: luôn dùng `newline=""` khi `open` để tránh dòng trống.

---

## 💻 Ứng dụng SMS

### A) Import students.csv → list[dict]
```python
from pathlib import Path
import csv

DATA = Path(__file__).resolve().parents[1] / "data"

def load_students(path=DATA/"students.csv"):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))
```

### B) Xuất JSON & CSV báo cáo
```python
import json, csv

def export_json(rows, path):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(rows, f, ensure_ascii=False, indent=2)

def export_csv(rows, path):
    if not rows: return
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=rows[0].keys())
        w.writeheader(); w.writerows(rows)
```

### C) Ghi log đơn giản
```python
from datetime import datetime
LOG = Path(__file__).resolve().parents[1] / "logs" / "app.log"
def write_log(msg: str):
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(f"{datetime.now().isoformat()} | {msg}\n")
```

---

## ✅ Best Practices
- Luôn dùng `with open(...)` để tự động đóng file.
- Chỉ rõ `encoding="utf-8"` và `newline=""` cho CSV.
- `pathlib` cho đường dẫn portable.
- Tách chức năng I/O thành hàm `load_*`, `export_*` để tái sử dụng.

---

## 📝 Bài tập
1. Đọc `students.csv`, đổi tên cột `year_of_birth` → `yob`, lưu ra `students_renamed.csv`.
2. Đọc `scores.csv`, ghép vào mỗi sinh viên trường `avg_score` (nếu có), xuất `students_with_gpa.json`.
3. Challenge: Ghi một log mỗi khi export thành công (ghi thời điểm + file đích).

---

## 📚 Tham khảo
- https://docs.python.org/3/library/pathlib.html
- https://docs.python.org/3/library/csv.html
- https://docs.python.org/3/library/json.html
