# Session 10: SQL Cơ bản — SELECT, WHERE, ORDER BY (SQLite)

## 🌟 Bối cảnh
Từ buổi này ta làm việc với **cơ sở dữ liệu**. Bạn sẽ thực hành trực tiếp trên file **SQLite `data/sms.db`**
đã seed sẵn 3 bảng: `students`, `courses`, `scores`.

```
students(id, name, gender, year_of_birth)
courses(id, name, credit)
scores(student_id, course_id, score)   -- PK (student_id, course_id)
```

---

## 🎯 Mục tiêu
- Nắm cú pháp cơ bản: `SELECT ... FROM ...`, `WHERE`, `ORDER BY`.
- Biết cách lọc, sắp xếp, giới hạn kết quả.
- Thực hành trực tiếp với `sqlite3` CLI (khuyến nghị) hoặc bất kỳ client SQLite nào.

---

## 🧰 Chuẩn bị môi trường
### Cách 1 — `sqlite3` CLI
```bash
sqlite3 data/sms.db
-- liệt kê bảng
.tables
-- xem schema 1 bảng
.schema students
```

### Cách 2 — Python (tùy chọn, nếu bạn không có sqlite3 CLI)
```bash
python -c "import sqlite3; import sys; con=sqlite3.connect('data/sms.db'); cur=con.cursor(); 
print(list(cur.execute('SELECT id,name FROM students ORDER BY id'))); con.close()"
```

---

## 🧠 Kiến thức cốt lõi

### 1) SELECT ... FROM ...
```sql
SELECT id, name, gender
FROM students;
```

### 2) WHERE — lọc theo điều kiện
```sql
SELECT id, name, year_of_birth
FROM students
WHERE gender = 'F' AND year_of_birth >= 2003;
```

### 3) ORDER BY — sắp xếp
```sql
SELECT id, name, year_of_birth
FROM students
ORDER BY year_of_birth DESC, name ASC;
```

### 4) LIMIT — giới hạn số dòng (tùy chọn)
```sql
SELECT id, name FROM students ORDER BY id LIMIT 2;
```

### 5) Thực hành trên bảng `scores`
```sql
SELECT student_id, course_id, score
FROM scores
WHERE score >= 8
ORDER BY score DESC;
```

---

## 🧪 Dữ liệu mẫu (đã seed sẵn)
**students**
```
1 | An   | M | 2003
2 | Binh | M | 2002
3 | Chi  | F | 2004
4 | Dao  | F | 2003
```
**courses**
```
101 | Math    | 3
102 | Physics | 4
103 | English | 2
```
**scores**
```
(1,101,8.5), (1,102,7.0), (2,101,6.0), (2,103,7.5),
(3,101,9.0), (3,102,8.0), (4,103,6.5)
```

---

## 📝 Bài tập (chỉ viết câu lệnh SQL)
> Mở `sqlite3 data/sms.db` rồi chạy từng câu. Không cần Python.

1. Lấy danh sách toàn bộ sinh viên (id, name, gender) sắp xếp theo `id` tăng dần.
2. Lọc sinh viên **nữ** sinh từ **2003** trở về sau (kèm `id, name, year_of_birth`).
3. Liệt kê tất cả bản ghi điểm có `score >= 7.5`, sắp xếp giảm dần theo `score`.
4. Lấy 2 sinh viên có `year_of_birth` **cao nhất** (trẻ nhất) — hiển thị `id, name, year_of_birth`.
5. (Thử thách) Lấy `id, name` của sinh viên có **ít nhất một** điểm < 7 trong `scores`.

> Gợi ý #5: Dùng `WHERE EXISTS` hoặc `IN` với subquery.
