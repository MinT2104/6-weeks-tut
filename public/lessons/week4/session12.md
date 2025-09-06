# Session 12: SQL — CRUD & Transactions (SQLite)

## 🌟 Bối cảnh
Sau khi biết **SELECT/JOIN/GROUP BY**, hôm nay bạn thực hành **CRUD**:
- **C**reate (INSERT), **R**ead (SELECT), **U**pdate (UPDATE), **D**elete (DELETE)
kèm **Transactions** (`BEGIN`, `COMMIT`, `ROLLBACK`) để đảm bảo tính toàn vẹn dữ liệu.

Ta dùng lại file **SQLite `data/sms.db`** với 3 bảng: `students`, `courses`, `scores`.

---

## 🎯 Mục tiêu
- Ghi nhớ cú pháp INSERT/UPDATE/DELETE.
- Hiểu khoá chính/khoá ngoại và tác động khi xoá (ON DELETE CASCADE).
- Biết dùng TRANSACTION để nhóm nhiều thao tác: tất cả-thành-công hoặc tất cả-huỷ.
- Thực hành rollback khi gặp lỗi (ví dụ INSERT trùng khóa chính).

---

## 🧠 Kiến thức cốt lõi

### 1) INSERT
```sql
-- Thêm 1 sinh viên
INSERT INTO students(id, name, gender, year_of_birth)
VALUES (7, 'Khanh', 'M', 2003);

-- Thêm nhiều bản ghi điểm
INSERT INTO scores(student_id, course_id, score) VALUES
(7, 101, 7.8),
(7, 103, 8.1);
```

### 2) UPDATE
```sql
-- Sửa tên sinh viên
UPDATE students
SET name = 'Binh Nguyen'
WHERE id = 2;

-- Cộng 0.2 điểm cho tất cả điểm môn English (id=103) (ví dụ minh hoạ)
UPDATE scores
SET score = MIN(score + 0.2, 10.0)
WHERE course_id = 103;
```

### 3) DELETE
```sql
-- Xoá một bản ghi điểm
DELETE FROM scores
WHERE student_id = 4 AND course_id = 105;

-- Nhờ FOREIGN KEY ON DELETE CASCADE, xoá SV sẽ xoá luôn điểm của SV đó
DELETE FROM students WHERE id = 6;
```

### 4) TRANSACTION
```sql
BEGIN TRANSACTION;
  INSERT INTO students(id, name, gender, year_of_birth) VALUES (8,'Long','M',2003);
  INSERT INTO scores(student_id, course_id, score) VALUES (8,101,8.0);
  INSERT INTO scores(student_id, course_id, score) VALUES (8,102,7.2);
COMMIT;

-- Nếu có lỗi, có thể ROLLBACK
BEGIN;
  INSERT INTO students(id, name, gender, year_of_birth) VALUES (1,'Trung','M',2003); -- trùng id -> lỗi
  INSERT INTO scores(student_id, course_id, score) VALUES (1,104,7.7);
ROLLBACK;
```

> Ghi chú: Trong SQLite CLI, bạn có thể dùng `BEGIN; ... COMMIT;` hoặc `BEGIN TRANSACTION;`.

---

## 🧪 Thực hành an toàn
- Trước khi xoá/sửa diện rộng, `SELECT` thử điều kiện để đảm bảo chỉ ảnh hưởng bản ghi mong muốn.
- Sao lưu DB (copy file `.db`) nếu cần.

---

## 📝 Bài tập (chỉ SQL)
1. Thêm sinh viên `id=7, name='Khanh', gender='M', year_of_birth=2003`.
2. Thêm 2 điểm cho `student_id=7`: (101, 7.8) và (103, 8.1).
3. Cập nhật tên sinh viên `id=2` thành `'Binh Nguyen'`.
4. Tăng mọi điểm môn **English** (`course_id=103`) thêm `0.2` nhưng không vượt quá `10.0`.
5. Xoá bản ghi điểm của sinh viên `id=4` ở môn `105`.
6. (Transaction) Thêm `id=8,'Long','M',2003` + 2 điểm; **sau đó rollback** (để dữ liệu trở về như cũ).
7. (Challenge) Thử **xoá sinh viên `id=6`**, quan sát các bản ghi liên quan trong `scores` (tác động `ON DELETE CASCADE`).

---

## 📚 Tham khảo
- SQLite transactions: https://sqlite.org/lang_transaction.html
- SQLite foreign key actions: https://sqlite.org/foreignkeys.html
