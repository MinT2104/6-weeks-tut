# Session 13: Python + SQL (sqlite3)

## 🌟 Bối cảnh
Giờ ta kết hợp **Python** với **SQLite** để thao tác dữ liệu từ code.  
Bạn sẽ biết cách:
- Kết nối DB (`sqlite3.connect`).
- Thực thi lệnh SQL bằng `cursor.execute`.
- Lấy dữ liệu (`fetchone`, `fetchall`).
- Truyền tham số an toàn với `?` (tránh SQL injection).
- Chuyển kết quả thành list[dict] cho dễ xử lý trong Python.

---

## 🎯 Mục tiêu
- Thành thạo API cơ bản của module `sqlite3`.
- Biết cách chạy query SELECT, INSERT từ Python.
- Biết cách đóng connection và dùng context manager.

---

## 🧠 Kiến thức

### 1) Kết nối và SELECT
```python
import sqlite3
con = sqlite3.connect("data/sms.db")
cur = con.cursor()

cur.execute("SELECT id, name FROM students ORDER BY id")
rows = cur.fetchall()
for r in rows:
    print(r)

con.close()
```

### 2) Truyền tham số an toàn
```python
sid = 1
cur.execute("SELECT id, name FROM students WHERE id = ?", (sid,))
print(cur.fetchone())
```

### 3) Mapping kết quả → list[dict]
```python
def dict_factory(cursor, row):
    return {col[0]: row[idx] for idx, col in enumerate(cursor.description)}

con = sqlite3.connect("data/sms.db")
con.row_factory = dict_factory
cur = con.cursor()
cur.execute("SELECT * FROM students")
print(cur.fetchall())
con.close()
```

### 4) INSERT/UPDATE từ Python
```python
con = sqlite3.connect("data/sms.db")
cur = con.cursor()
cur.execute("INSERT INTO students(id,name,gender,year_of_birth) VALUES (7,'Khanh','M',2003)")
con.commit()
con.close()
```

---

## 💻 Ứng dụng SMS
- Viết hàm `get_students()` trả về danh sách sinh viên.
- Viết hàm `get_scores(student_id)` trả về điểm của 1 sinh viên.
- Viết hàm `get_gpa(student_id)` tính GPA.

---

## 📝 Bài tập
1. Viết hàm `get_students()` lấy toàn bộ sinh viên.
2. Viết hàm `get_scores(sid)` trả về list điểm (course_id, score) của sinh viên.
3. Viết hàm `get_gpa(sid)` tính GPA (AVG score).
4. (Challenge) In bảng: id, name, GPA (tính trực tiếp bằng Python).

---

## 📚 Tham khảo
- https://docs.python.org/3/library/sqlite3.html
