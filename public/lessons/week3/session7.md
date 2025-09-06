# Session 7: Xử lý ngoại lệ (Exception Handling)

## 🌟 Bối cảnh
Trong SMS, dữ liệu đầu vào có thể lỗi: người dùng nhập chữ thay vì số, file CSV thiếu cột, hoặc phép chia cho 0 khi tính toán.  
Python cung cấp cơ chế **try/except/finally** và cho phép định nghĩa **ngoại lệ tùy chỉnh**.

---

## 🎯 Mục tiêu
- Hiểu sự khác biệt giữa lỗi (Error) & ngoại lệ (Exception).
- Biết dùng `try/except/else/finally`.
- Bắt các ngoại lệ thường gặp (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`).
- Tạo ngoại lệ tùy chỉnh để validate dữ liệu trong SMS.

---

## 🧠 Kiến thức

### 1) Cấu trúc try/except
```python
try:
    x = int("abc")
except ValueError as e:
    print("Lỗi chuyển đổi:", e)
```

### 2) try/except/else/finally
```python
try:
    f = open("data/students.csv", encoding="utf-8")
except FileNotFoundError:
    print("Không tìm thấy file.")
else:
    rows = f.read().splitlines()
    print("Số dòng:", len(rows))
finally:
    try: f.close()
    except: pass
```

### 3) Nhiều except
```python
try:
    1/0
except ZeroDivisionError:
    print("Không thể chia cho 0")
except Exception as e:
    print("Ngoại lệ khác:", e)
```

### 4) Ngoại lệ tùy chỉnh
```python
class ValidationError(Exception):
    pass

def validate_score(x):
    if not (0 <= x <= 10):
        raise ValidationError(f"Điểm không hợp lệ: {x}")
```

---

## 💻 Ứng dụng SMS

### A) Nhập điểm an toàn
```python
def safe_float(prompt):
    try:
        return float(input(prompt))
    except ValueError:
        print("Bạn cần nhập số.")
        return None
```

### B) Validate điểm
```python
try:
    validate_score(11)
except ValidationError as e:
    print("Bắt ngoại lệ:", e)
```

### C) Đọc file an toàn
```python
from pathlib import Path
import csv
p = Path("data/students.csv")
try:
    with open(p, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
        print("Số SV:", len(rows))
except FileNotFoundError:
    print("File không tồn tại:", p)
```

---

## ⚠️ Lỗi thường gặp
- Quên `finally` để đóng tài nguyên (file, DB).
- Bắt ngoại lệ quá rộng (`except:`) → khó debug.
- Tự raise Exception chung chung thay vì subclass cụ thể.

---

## ✅ Best Practices
- Bắt ngoại lệ hẹp và cụ thể.
- Dùng `finally` cho cleanup, hoặc context manager (`with`).
- Tạo ngoại lệ tùy chỉnh khi muốn báo lỗi domain (như điểm ngoài [0,10]).

---

## 📝 Bài tập
1. Viết hàm `safe_div(a,b)` trả về `None` nếu chia cho 0.
2. Viết hàm `input_score()` nhập điểm, validate trong [0,10], nếu sai raise `ValidationError`.
3. Đọc file `students.csv`, nếu thiếu thì in thông báo lỗi thân thiện.
4. Challenge: viết `load_students(path)` — nếu file lỗi format CSV thì raise `FormatError` tùy chỉnh.

---

## 📚 Tham khảo
- https://docs.python.org/3/tutorial/errors.html
- RealPython: Python Exceptions: An Introduction
