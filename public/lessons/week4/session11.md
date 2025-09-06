# Session 11: SQL — JOIN & Aggregation

## 🌟 Bối cảnh
Khi dữ liệu nằm trong nhiều bảng, ta cần **JOIN** để kết hợp.
Khi muốn thống kê, cần dùng **Aggregation** (`COUNT`, `AVG`, `SUM`, ...) kèm `GROUP BY`.

Trong SMS, ví dụ:
- Ghép sinh viên ↔ điểm ↔ môn học để xem kết quả chi tiết.
- Tính GPA mỗi sinh viên.
- Đếm số môn theo từng sinh viên.

---

## 🎯 Mục tiêu
- Hiểu INNER JOIN và LEFT JOIN.
- Biết dùng GROUP BY, HAVING để thống kê.
- Thực hành tính GPA, đếm số môn, điểm trung bình theo môn.

---

## 🧠 Kiến thức

### 1) INNER JOIN
```sql
SELECT s.id, s.name, c.name AS course, sc.score
FROM students s
JOIN scores sc ON s.id = sc.student_id
JOIN courses c ON sc.course_id = c.id
ORDER BY s.id;
```

### 2) LEFT JOIN
```sql
SELECT s.id, s.name, c.name, sc.score
FROM students s
LEFT JOIN scores sc ON s.id = sc.student_id
LEFT JOIN courses c ON sc.course_id = c.id;
```

### 3) GROUP BY + Aggregation
```sql
-- GPA mỗi sinh viên
SELECT s.id, s.name, ROUND(AVG(sc.score),2) AS gpa
FROM students s
JOIN scores sc ON s.id = sc.student_id
GROUP BY s.id, s.name
ORDER BY gpa DESC;
```

### 4) HAVING (lọc sau GROUP BY)
```sql
-- Chỉ lấy SV có GPA >= 8
SELECT s.id, s.name, ROUND(AVG(sc.score),2) AS gpa
FROM students s
JOIN scores sc ON s.id = sc.student_id
GROUP BY s.id, s.name
HAVING gpa >= 8;
```

### 5) COUNT
```sql
-- Đếm số SV theo giới tính
SELECT gender, COUNT(*) AS total
FROM students
GROUP BY gender;
```

---

## 📝 Bài tập
1. Liệt kê tất cả điểm kèm tên SV và tên môn học (JOIN 3 bảng).
2. Tính GPA cho mỗi SV, sắp xếp giảm dần theo GPA.
3. Đếm số lượng SV theo `gender`.
4. Tính điểm trung bình theo môn học, sắp xếp giảm dần.
5. (Challenge) Tìm SV có GPA cao nhất.

---

## 📚 Tham khảo
- SQLite SELECT documentation
- https://www.sqltutorial.org/sql-aggregate-functions/
