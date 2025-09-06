# Session 3: Hàm (Functions) & Module trong Python

## 🌟 Bối cảnh
Khi dự án lớn dần, ta không thể viết tất cả trong một khối lệnh. Cần tách thành **hàm** để tái sử dụng, và **module** để tổ chức code.  
Trong SMS, ta sẽ viết các hàm tính GPA, in profile, và tách thành file riêng.

---

## 🎯 Mục tiêu
- Hiểu cấu trúc và cú pháp định nghĩa hàm trong Python.
- Tham số, giá trị mặc định, giá trị trả về.
- Biết cách import module và tái sử dụng code.
- Ứng dụng: viết hàm `compute_gpa`, `classify_gpa`, `print_profile` và tổ chức vào file helpers.

---

## 🧠 Kiến thức

### 1) Định nghĩa hàm
```python
def greet(name: str):
    return f"Xin chào {name}"
```

### 2) Tham số mặc định & keyword arguments
```python
def power(base, exp=2):
    return base ** exp

print(power(3))      # 9
print(power(3, 3))   # 27
```

### 3) Trả về nhiều giá trị
```python
def min_max(values):
    return min(values), max(values)

lo, hi = min_max([3,7,1,9])
```

### 4) Module & import
- Tạo file `helpers.py` chứa hàm.
- Import bằng `import helpers` hoặc `from helpers import compute_gpa`.

---

## 💻 Ứng dụng SMS

### helpers.py
```python
def compute_gpa(scores):
    return sum(scores)/len(scores) if scores else 0.0

def classify_gpa(gpa: float) -> str:
    if gpa < 5: return "Yếu"
    if gpa < 6.5: return "TB"
    if gpa < 8: return "Khá"
    return "Giỏi"

def print_profile(student: dict):
    gpa = compute_gpa(student["scores"])
    grade = classify_gpa(gpa)
    print(f"[{student['id']}] {student['name']} ({student['gender']}) — GPA {gpa:.2f} ({grade})")
```

### main.py
```python
import helpers

student = {"id":1,"name":"An","gender":"M","scores":[8.5,7.8,9.0]}
helpers.print_profile(student)
```

---

## ⚠️ Lỗi thường gặp
- Quên `return` → hàm trả về None.
- Định nghĩa hàm sau khi gọi → Python báo lỗi NameError.
- Import sai đường dẫn module.

---

## ✅ Best Practices
- Mỗi hàm nên làm **một nhiệm vụ rõ ràng**.
- Đặt tên mô tả hành động: `compute_gpa`, `add_student`.
- Tách code dùng nhiều lần vào module helpers.

---

## 📝 Bài tập
1. Viết hàm `is_prime(n)` kiểm tra số nguyên tố.
2. Viết hàm `average(lst)` tính giá trị trung bình của list.
3. Viết module `sms_helpers.py` với các hàm cho SMS (gpa, classify, profile).
4. Challenge: Viết module `stats.py` có hàm `min_score(students)` và `max_score(students)`.

---

## 📚 Tham khảo
- https://docs.python.org/3/tutorial/modules.html
- RealPython: Defining Your Own Python Function
