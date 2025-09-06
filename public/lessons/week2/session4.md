# Session 4: Cấu trúc dữ liệu — List, Dict, Set & Comprehensions

## 🌟 Bối cảnh
Trong SMS, chúng ta cần lưu danh sách sinh viên, ánh xạ ID → hồ sơ, loại bỏ trùng lặp tên…  
Python cung cấp **list**, **dict**, **set** và cú pháp **comprehension** giúp viết code ngắn gọn, dễ hiểu.

---

## 🎯 Mục tiêu
- Sử dụng thành thạo `list`, `dict`, `set` và thao tác CRUD cơ bản.
- Dùng comprehension để lọc/chuyển đổi dữ liệu nhanh.
- Ứng dụng vào SMS: danh sách sinh viên, tra cứu theo ID, xóa trùng, tìm top điểm.

---

## 🧠 Kiến thức

### 1) List (danh sách có thứ tự, cho phép trùng)
```python
students = ["An", "Binh", "Chi"]
students.append("Dao")
students[1] = "Bình"
del students[0]
print(students)  # ['Bình', 'Chi', 'Dao']
```

- Các phương thức hay dùng: `append`, `extend`, `insert`, `pop`, `remove`, `sort`, `reverse`.

### 2) Dict (ánh xạ khóa → giá trị)
```python
student = {"id": 1, "name": "An", "gender": "M", "scores": [8.5, 7.8]}
student["name"] = "An Nguyen"   # update
student["scores"].append(9.0)   # nested update
print(student.get("yob", "unknown"))  # an toàn hơn student["yob"]
```

- Duyệt dict: `for k, v in student.items(): ...`

### 3) Set (tập hợp không thứ tự, không trùng)
```python
names = {"An", "Binh", "Chi", "An"}
print(names)             # {'Chi', 'An', 'Binh'}
print("Giao:", names & {"An","Dao"})
print("Hợp:", names | {"Dao","Em"})
```

### 4) Comprehensions
```python
scores = [7.5, 8.0, 5.5, 9.0]
passed = [s for s in scores if s >= 5.0]            # lọc
rounded = [round(s, 1) for s in scores]             # chuyển đổi
name_len = {n: len(n) for n in ["An","Binh","Chi"]} # dict comp
letters = {c for c in "Mississippi"}                # set comp
```

---

## 💻 Ứng dụng vào SMS

### A) Danh sách sinh viên (list[dict]) + CRUD
```python
students = [
    {"id":1,"name":"An","gender":"M","scores":[8.5,7.8]},
    {"id":2,"name":"Binh","gender":"M","scores":[6.0,7.2]},
    {"id":3,"name":"Chi","gender":"F","scores":[9.0,8.2]},
]

# Create
students.append({"id":4,"name":"Dao","gender":"F","scores":[6.5]})
# Read
print(next((s for s in students if s["id"]==2), None))
# Update
for s in students:
    if s["id"] == 1: s["name"] = "An Nguyen"
# Delete
students = [s for s in students if s["id"] != 2]
```

### B) Map ID → Student (dict) cho tra cứu O(1)
```python
by_id = {s["id"]: s for s in students}   # dict comp
s3 = by_id.get(3)
```

### C) Xử lý trùng tên (set)
```python
unique_names = set(s["name"] for s in students)
```

### D) Tính GPA & lọc top
```python
def gpa(scores): return sum(scores)/len(scores) if scores else 0.0
top = sorted(students, key=lambda s: gpa(s["scores"]), reverse=True)[:2]
```

---

## ⚠️ Lỗi thường gặp
- Lẫn lộn biến bản sao vs tham chiếu (sao chép shallow): `copy()`/`deepcopy()` khi cần.
- Dùng `list.remove` với giá trị không tồn tại → ValueError (hãy kiểm tra trước).
- Truy cập `dict[key]` khi key chưa tồn tại → KeyError (dùng `.get`).

---

## ✅ Best Practices
- Chọn cấu trúc phù hợp: **list** cho thứ tự/duyệt, **dict** cho tra cứu theo khóa, **set** để loại trùng và toán tử tập hợp.
- Dùng comprehension khi xử lý dữ liệu ngắn gọn.
- Định nghĩa hàm `gpa`, `classify_gpa` để tái sử dụng.

---

## 📝 Bài tập
1. Tạo danh sách `students` như trên, viết CRUD theo `id`.
2. Tạo `by_id = {id: student}` bằng dict comprehension; viết hàm `find_by_id(by_id, sid)`.
3. Dùng set để đếm số tên **không trùng** trong danh sách.
4. Challenge: Sắp xếp sinh viên theo **GPA giảm dần**, nếu bằng nhau thì theo **tên tăng dần**.

---

## 📚 Tham khảo
- https://docs.python.org/3/tutorial/datastructures.html
- Fluent Python — Chapter on Data Structures
