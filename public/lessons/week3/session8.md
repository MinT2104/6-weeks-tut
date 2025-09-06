# Session 8: Lập trình Hướng đối tượng (OOP) — Cơ bản

## 🌟 Bối cảnh
Lập trình hướng đối tượng (OOP) là cách tổ chức code bằng **class** và **object**, giúp mô hình hóa thế giới thực.  
Trong SMS, ta có thể biểu diễn `Student`, `Course`, `Score` dưới dạng **class** thay vì dict.

---

## 🎯 Mục tiêu
- Hiểu khái niệm class, object, thuộc tính (attribute) và phương thức (method).
- Viết class với `__init__`, tạo object từ class.
- Dùng method để thực hiện hành động trên object.
- Ghi đè `__str__` để in object đẹp.
- Hiểu kế thừa (inheritance) cơ bản.

---

## 🧠 Kiến thức

### 1) Class & Object
```python
class Student:
    def __init__(self, sid, name, gender, yob):
        self.sid = sid
        self.name = name
        self.gender = gender
        self.yob = yob

s1 = Student(1, "An", "M", 2003)
print(s1.name)
```

### 2) Method
```python
class Student:
    def __init__(self, sid, name):
        self.sid = sid
        self.name = name

    def greet(self):
        return f"Xin chào, tôi là {self.name}"

s = Student(1,"An")
print(s.greet())
```

### 3) __str__ in object
```python
class Student:
    def __init__(self, sid, name, gender):
        self.sid = sid; self.name = name; self.gender = gender
    def __str__(self):
        return f"[{self.sid}] {self.name} ({self.gender})"

print(Student(1,"An","M"))
```

### 4) Inheritance
```python
class Person:
    def __init__(self, name):
        self.name = name
    def hello(self): return f"Hello, I am {self.name}"

class Student(Person):
    def __init__(self, sid, name, gender):
        super().__init__(name)
        self.sid = sid; self.gender = gender
    def __str__(self): return f"[{self.sid}] {self.name} ({self.gender})"

s = Student(1,"An","M")
print(s.hello(), "|", s)
```

---

## 💻 Ứng dụng SMS (phiên bản cơ bản)
```python
class Student:
    def __init__(self, sid, name, gender, scores=None):
        self.sid = sid; self.name = name; self.gender = gender
        self.scores = scores or []
    def gpa(self):
        return sum(self.scores)/len(self.scores) if self.scores else 0.0
    def __str__(self):
        return f"[{self.sid}] {self.name} ({self.gender}) — GPA {self.gpa():.2f}"

s = Student(1,"An","M",[8.5,7.8,9.0])
print(s)
```

---

## ⚠️ Lỗi thường gặp
- Quên `self` trong tham số method.
- Gọi method/class sai cú pháp (`Student.greet()` thay vì `s.greet()`).
- Quên `super().__init__()` khi kế thừa.

---

## ✅ Best Practices
- Đặt tên class PascalCase (`Student`, `Course`).
- Giữ method ngắn gọn, tập trung vào một nhiệm vụ.
- Dùng `__str__` để dễ debug.

---

## 📝 Bài tập
1. Tạo class `Course` gồm id, name, credit. Viết `__str__` in ra `id - name (credit)`.
2. Tạo class `Score` gồm student_id, course_id, score. Viết `__str__` in ra đẹp.
3. Thêm method `classify()` vào `Student` để phân loại theo GPA.
4. Challenge: Viết class `Person` → kế thừa `Student` (thêm gender, yob).

---

## 📚 Tham khảo
- https://docs.python.org/3/tutorial/classes.html
- RealPython: Python Classes and Objects
