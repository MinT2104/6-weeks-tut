# Session 6: Mini Project — Ôn tập Python cơ bản + 2 công cụ CLI cho SMS

## 🌟 Bối cảnh
Kết thúc Chương Python cơ bản (Tuần 1–2), ta tổng hợp kiến thức qua **hai công cụ CLI nhỏ** cho
**Student Management System (SMS)**:
1) `gpa_calc`: tính GPA cho một sinh viên theo danh sách điểm nhập vào.
2) `student_search`: tìm sinh viên theo từ khóa tên/ID, có tùy chọn lọc điểm.

Mục tiêu là rèn luyện: I/O, điều kiện, vòng lặp, hàm, cấu trúc dữ liệu, và tổ chức code sạch.

---

## 🎯 Mục tiêu
- Ôn tập biến, kiểu dữ liệu, if/elif/else, for/while, hàm và module.
- Áp dụng list/dict/set, comprehension, xử lý input, validate dữ liệu (0–10).
- Tạo **CLI menu** đơn giản để người dùng tương tác.
- Tổ chức mã nguồn tách file, dễ mở rộng ở các tuần tiếp theo.

---

## 🧠 Kiến thức & Thiết kế

### 1) Thiết kế thư mục
```
sms_session06/
  src/
    s06_gpa_calc.py        # Tool 1
    s06_student_search.py  # Tool 2
    s06_utils.py           # hàm dùng chung (gpa, classify, load CSV)
  data/
    students.csv
```

### 2) Hàm dùng chung (s06_utils.py)
- `compute_gpa(scores)`: float
- `classify_gpa(gpa)`: str
- `load_students(path)`: list[dict]

### 3) Tool 1 — `gpa_calc`
- Hỏi số lượng môn → nhập lần lượt điểm (0–10), validate → tính GPA + xếp loại.
- Hỗ trợ **nhập nhanh**: nhận chuỗi `"8.5,7,9,6.5"` → phân tách → ép float.

### 4) Tool 2 — `student_search`
- Đọc `data/students.csv`.
- Tìm theo **tên chứa từ khóa** (không phân biệt hoa thường) hoặc theo **ID**.
- Tùy chọn lọc theo `gender` hoặc theo `year_of_birth >= N`.
- In kết quả đẹp: `[id] tên (gender) — yob`.

---

## 💻 Demo code


### s06_utils.py
```python
from pathlib import Path
import csv

def compute_gpa(scores):
    return sum(scores)/len(scores) if scores else 0.0

def classify_gpa(gpa: float) -> str:
    if gpa < 5: return "Yếu"
    if gpa < 6.5: return "TB"
    if gpa < 8: return "Khá"
    return "Giỏi"

DATA = Path(__file__).resolve().parents[1] / "data"

def load_students(path=DATA/"students.csv"):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))
```

### s06_gpa_calc.py
```python
from s06_utils import compute_gpa, classify_gpa

def parse_scores(raw: str):
    try:
        return [float(x.strip()) for x in raw.split(",") if x.strip() != ""]
    except ValueError:
        return []

def run():
    raw = input("Nhập điểm (phân tách bởi dấu phẩy, vd: 8.5,7,9): ")
    scores = parse_scores(raw)
    if not scores or any(not (0 <= s <= 10) for s in scores):
        print("Điểm không hợp lệ. Vui lòng nhập các số trong [0,10].")
        return
    gpa = compute_gpa(scores)
    print(f"GPA: {gpa:.2f} — {classify_gpa(gpa)}")

if __name__ == "__main__":
    run()
```

### s06_student_search.py
```python
from s06_utils import load_students

def search_by_name(rows, keyword: str):
    kw = keyword.lower()
    return [r for r in rows if kw in r["name"].lower()]

def search_by_id(rows, sid: int):
    return [r for r in rows if int(r["id"]) == sid]

def filter_gender(rows, gender):
    g = gender.upper()
    return [r for r in rows if r["gender"].upper() == g]

def filter_yob_min(rows, yob_min):
    return [r for r in rows if int(r["year_of_birth"]) >= yob_min]

def pretty(rows):
    for r in rows:
        print(f"[{r['id']}] {r['name']} ({r['gender']}) — {r['year_of_birth']}")

def run():
    rows = load_students()
    print("1) Tìm theo tên | 2) Tìm theo ID")
    choice = input("Chọn: ").strip()
    result = []
    if choice == "1":
        kw = input("Nhập từ khóa tên: ").strip()
        result = search_by_name(rows, kw)
    elif choice == "2":
        try:
            sid = int(input("Nhập ID: "))
        except Exception:
            print("ID không hợp lệ"); return
        result = search_by_id(rows, sid)
    else:
        print("Lựa chọn không hợp lệ."); return

    # Optional filters
    g = input("Lọc giới tính (M/F, enter bỏ qua): ").strip()
    if g:
        result = filter_gender(result, g)
    yob_min = input("Lọc năm sinh >= (enter bỏ qua): ").strip()
    if yob_min:
        try: result = filter_yob_min(result, int(yob_min))
        except Exception: print("Năm sinh không hợp lệ, bỏ qua.")

    if not result:
        print("Không tìm thấy.")
    else:
        pretty(result)

if __name__ == "__main__":
    run()
```

---

## ⚠️ Lỗi thường gặp
- Người dùng nhập sai định dạng → luôn **validate** và có thông báo rõ ràng.
- Dữ liệu thiếu cột → dùng `DictReader` và kiểm tra `keys()`.
- So sánh chuỗi có dấu/không dấu → (nâng cao) có thể chuẩn hóa Unicode.

---

## ✅ Best Practices
- Tách logic ra hàm độc lập, giúp dễ test (ví dụ: `parse_scores`, `search_by_name`).
- In kết quả thống nhất một format.
- Đặt default path cho data trong `s06_utils` để code gọn và portable.

---

## 📝 Bài tập
1. Thêm chức năng **sửa tên** một sinh viên ngay trong `student_search` (nếu tìm thấy đúng 1 bản ghi).
2. `gpa_calc`: hỗ trợ nhập **dạng khoảng** `8-9` để tự mở rộng thành `[8.0, 8.5, 9.0]` (nâng cao).
3. Viết file `tests/test_session6.py` để test `parse_scores`, `search_by_name`.

---

## 📚 Tham khảo
- Python csv module: https://docs.python.org/3/library/csv.html
- Unicode normalization: https://docs.python.org/3/library/unicodedata.html
