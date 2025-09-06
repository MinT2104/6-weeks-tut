# Session 1: Giới thiệu Python & Khởi động Project Student Management System

## 🌟 Bức tranh tổng quát
Trong 6 tuần tới, ta sẽ xây dựng **Student Management System (SMS)**: quản lý sinh viên, môn học, và điểm số; kết hợp **Python + SQLite + Pandas + Matplotlib**.  
Buổi 1 đặt nền móng: cài đặt, chạy chương trình, biến – kiểu dữ liệu, I/O, và viết những đoạn mã đầu tiên phục vụ SMS.

---

## 🎯 Mục tiêu học tập
- Cài đặt và kiểm tra môi trường Python 3.
- Chạy chương trình theo 3 cách: REPL, file `.py`, và (tuỳ chọn) notebook.
- Hiểu biến, kiểu dữ liệu cơ bản (`int`, `float`, `str`, `bool`) và ép kiểu.
- Viết chương trình I/O đầu tiên có tương tác với người dùng.
- Đặt bài toán **SMS**: biểu diễn sinh viên & điểm số dưới dạng cấu trúc đơn giản.

---

## 🧠 Kiến thức cốt lõi

### 1) Cài đặt & môi trường
- Tải Python từ https://www.python.org/downloads/
- Kiểm tra phiên bản: `python --version` hoặc `python3 --version`
- Tạo **virtualenv** (khuyến nghị cho các buổi về sau):
  ```bash
  python -m venv .venv
  # mac/linux: source .venv/bin/activate
  # windows:   .venv\Scripts\activate
  ```
- Cài thư viện khi cần: `pip install <package>`

### 2) Chạy chương trình
- **REPL**: gõ `python` rồi thử `print("Hello")`
- **File .py**: tạo `hello.py` → `python hello.py`
- **Notebook (tuỳ chọn)**: Jupyter giúp kết hợp văn bản + code + biểu đồ

### 3) Biến & Kiểu dữ liệu
- Python là **dynamically typed** (không khai báo kiểu trước).
- Kiểu cơ bản: `int`, `float`, `str`, `bool`
- Ép kiểu: `int("10")`, `float("3.14")`, `str(2025)`, `bool(0)`
- F-string: `f"Xin chào {name}"`

### 4) Nhập/Xuất (I/O)
- `input()` luôn trả về **string** → cần ép kiểu khi tính toán
- `print(a, b, sep=", ", end="\n")` điều chỉnh phân tách & xuống dòng

### 5) Đặt bài toán SMS
- Biểu diễn **sinh viên** dạng dict:
  ```python
  student = {"id": 1, "name": "An", "gender": "M", "scores": [8.5, 7.8]}
  ```
- Tính **GPA** đơn giản: trung bình cộng danh sách điểm.
- In **profile** sinh viên có định dạng đẹp.

---

## 💻 Demo code từng bước

### A. Hello + Biến + In định dạng
```python
print("Xin chào Python!")
age = 20
name = "Minh"
is_student = True
print(f"Tên: {name} | Tuổi: {age} | SV: {is_student}")
```

### B. I/O cơ bản + ép kiểu
```python
your_name = input("Nhập tên của bạn: ")
year = int(input("Nhập năm sinh: "))
print(f"Xin chào {your_name}, bạn {2025 - year} tuổi.")
```

### C. Cấu trúc dữ liệu cho SMS (phiên bản tối giản buổi 1)
```python
student = {"id": 1, "name": "An", "gender": "M", "scores": [8.5, 7.8, 9.0]}
gpa = sum(student["scores"]) / len(student["scores"])
print(f"SV: {student['id']} - {student['name']} | GPA: {round(gpa,2)}")
```

---

## ⚠️ Lỗi thường gặp & cách khắc phục
- **IndentationError**: thiếu/thừa thụt dòng → dùng 4 spaces, tránh tab.
- **TypeError do ép kiểu**: `int("abc")` → bắt ngoại lệ hoặc validate đầu vào.
- **Unicode**: đảm bảo file mã hoá UTF-8 khi dùng tiếng Việt.

---

## ✅ Best Practices (áp dụng ngay)
- Dùng f-string cho format chuỗi.
- Đặt tên biến **snake_case**: `year_of_birth`, `student_name`.
- Chia nhỏ bài toán thành hàm (từ buổi 3 trở đi sẽ chuẩn hoá thành hàm).

---

## 🔍 Ghi chú nâng cao (tuỳ chọn)
- Thử `python -i file.py` để chạy file xong tiếp tục ở REPL với biến còn giữ.
- Dùng `dir(obj)` và `help(func)` để tự khám phá.

---

## 📝 Bài tập
1. **I/O**: Nhập `name`, `yob` → in `"Xin chào <name>, bạn <age> tuổi"`.
2. **GPA**: Với `scores = [7.5, 8.0, 6.5, 9.0]` tính GPA, in 2 chữ số thập phân.
3. **Profile**: Tạo dict sinh viên (id, name, gender, scores) → in profile.
4. **Challenge**: Hỏi số lượng môn, cho nhập lần lượt điểm từng môn (0–10), tính GPA, phân loại: `Yếu <5`, `TB 5–6.4`, `Khá 6.5–7.9`, `Giỏi ≥8`.

---

## 📚 Tham khảo
- Python Official Tutorial: https://docs.python.org/3/tutorial/
- Real Python: https://realpython.com/
- Automate the Boring Stuff with Python
