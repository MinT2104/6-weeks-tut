# Session 2: Cấu trúc điều khiển (Control Flow) trong Python

## 🌟 Bối cảnh
Trong quản lý sinh viên, ta thường cần **điều kiện** (nếu/khác) và **lặp lại** (duyệt nhiều sinh viên, tính toán nhiều điểm).  
Buổi 2 sẽ đi sâu vào `if/elif/else`, vòng lặp `for`, `while`, và các câu lệnh điều khiển `break`, `continue`.

---

## 🎯 Mục tiêu
- Sử dụng được `if/elif/else` để phân loại dữ liệu (ví dụ: xếp loại GPA).
- Viết vòng lặp `for`, `while` để duyệt danh sách sinh viên/điểm.
- Sử dụng `break`, `continue` để kiểm soát vòng lặp.
- Ứng dụng ngay trong project SMS: in danh sách sinh viên, phân loại kết quả học tập.

---

## 🧠 Kiến thức

### 1) If / elif / else
```python
gpa = 7.6
if gpa < 5:
    grade = "Yếu"
elif gpa < 6.5:
    grade = "Trung bình"
elif gpa < 8:
    grade = "Khá"
else:
    grade = "Giỏi"
print("Xếp loại:", grade)
```

### 2) For loop
```python
students = ["An", "Bình", "Chi"]
for name in students:
    print("Xin chào", name)
```

### 3) While loop
```python
n = 5
while n > 0:
    print(n)
    n -= 1
print("Hết!")
```

### 4) Break & Continue
```python
for i in range(1, 6):
    if i == 3:
        continue   # bỏ qua 3
    if i == 5:
        break      # dừng hẳn khi gặp 5
    print(i)
```

---

## 💻 Ứng dụng vào SMS

### In danh sách sinh viên từ CSV
```python
import csv
with open("data/students.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(f"[{row['id']}] {row['name']} ({row['gender']}) - {row['year_of_birth']}")
```

### Xếp loại GPA hàng loạt
```python
students = [
    {"id":1,"name":"An","scores":[8.5,7.8]},
    {"id":2,"name":"Bình","scores":[6.0,7.2]}
]
for s in students:
    gpa = sum(s["scores"])/len(s["scores"])
    if gpa < 5: grade = "Yếu"
    elif gpa < 6.5: grade = "TB"
    elif gpa < 8: grade = "Khá"
    else: grade = "Giỏi"
    print(f"{s['name']} — GPA {gpa:.2f} ({grade})")
```

---

## ⚠️ Lỗi thường gặp
- Quên dấu `:` sau if/for/while.
- Sử dụng `=` thay vì `==` trong điều kiện.
- Vòng lặp vô hạn do quên cập nhật biến trong `while`.

---

## ✅ Best Practices
- Ưu tiên vòng lặp `for` khi biết trước số lần lặp.
- Với nhiều điều kiện, nên dùng `elif` thay vì lồng `if`.
- Dùng `enumerate(list)` khi cần cả chỉ số và giá trị.

---

## 📝 Bài tập
1. Viết chương trình nhập 1 số n → in bảng cửu chương n.
2. In danh sách 10 số lẻ đầu tiên bằng vòng lặp `for`.
3. Với `scores = [7.5, 8.0, 5.5, 9.0]`: dùng vòng lặp tính điểm trung bình.
4. Challenge: Đọc `students.csv`, in ra GPA + xếp loại của từng sinh viên.

---

## 📚 Tham khảo
- https://docs.python.org/3/tutorial/controlflow.html
- Automate the Boring Stuff — Chapter 2
