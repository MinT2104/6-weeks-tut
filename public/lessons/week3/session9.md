# Session 9: Làm việc với API — HTTP Requests & JSON Parsing

## 🌟 Bối cảnh
Nhiều ứng dụng hiện đại cần **lấy/gửi dữ liệu qua Web API**. Trong SMS, bạn có thể đồng bộ danh sách sinh viên,
điểm, hay báo cáo từ một dịch vụ bên ngoài. Buổi này ta học cách dùng **`requests`** để gọi API, xử lý lỗi, và parse JSON.

---

## 🎯 Mục tiêu
- Nắm cơ bản HTTP: method (GET/POST), status code, headers, params.
- Gọi API bằng `requests`, set timeout & kiểm tra `status_code`.
- Parse JSON với `response.json()` và validate dữ liệu.
- Thiết kế hàm wrapper `safe_get(url)` xử lý lỗi mạng.
- Ứng dụng: gọi `jsonplaceholder.typicode.com` (API giả lập công khai).

---

## 🧠 Kiến thức

### 1) HTTP cơ bản
- **Method**: GET (lấy), POST (tạo), PUT/PATCH (sửa), DELETE (xoá).
- **Status code**: 2xx thành công, 4xx lỗi phía client, 5xx lỗi server.
- **Headers**: metadata yêu cầu/đáp ứng (ví dụ `Content-Type: application/json`).
- **Query params**: `?page=2&limit=10`.

### 2) Dùng `requests`
```python
import requests

url = "https://jsonplaceholder.typicode.com/users"
r = requests.get(url, timeout=10)
if r.status_code == 200:
    data = r.json()            # parse JSON -> Python objects
else:
    print("Lỗi:", r.status_code, r.text[:200])
```

### 3) Xử lý lỗi
- `requests.Timeout`: server chậm hoặc mạng kém → set `timeout`.
- `requests.RequestException`: tất cả lỗi request → nên bắt để không crash.
- Kiểm tra `Content-Type` là `application/json` trước khi `r.json()` (nếu cần chặt chẽ).

### 4) Ứng dụng SMS: map dữ liệu từ API vào model đơn giản
- Ví dụ: **users** → coi như “sinh viên” demo: `id`, `name`, `email`.
- **posts** → coi như “bài viết”/“ghi chú học tập”.

---

## 💻 Ví dụ thực hành

### A) GET users
```python
import requests

def fetch_users():
    url = "https://jsonplaceholder.typicode.com/users"
    try:
        r = requests.get(url, timeout=10)
        r.raise_for_status()
        return r.json()
    except requests.RequestException as e:
        print("Request error:", e)
        return []
```

### B) Map & in đẹp
```python
users = fetch_users()
for u in users[:3]:
    print(f"[{u['id']}] {u['name']} — {u['email']}")
```

### C) GET posts theo user
```python
def fetch_posts_by_user(user_id: int):
    url = "https://jsonplaceholder.typicode.com/posts"
    try:
        r = requests.get(url, params={"userId": user_id}, timeout=10)
        r.raise_for_status()
        return r.json()
    except requests.RequestException as e:
        print("Request error:", e)
        return []
```

---

## ⚠️ Lỗi thường gặp
- Quên `timeout` → chương trình “treo” khi mạng chậm.
- Gọi `r.json()` khi `status_code` != 2xx → ném lỗi.
- Không kiểm tra field tồn tại trước khi truy cập.

---

## ✅ Best Practices
- Đặt `timeout` cho mọi request. Dùng `raise_for_status()`.
- Tách code thành hàm: `fetch_*`, `transform_*` để test dễ.
- Log/print thông báo rõ ràng khi lỗi, nhưng tránh lộ secrets.

---

## 📝 Bài tập
1. Viết `fetch_users()` lấy users và in `id`, `name`, `email` (chỉ 5 dòng đầu).
2. Viết `fetch_posts_by_user(uid)` và in ra 3 post đầu (id, title).
3. Challenge: viết `fetch_todos()` và thống kê số `completed` theo `userId`.

---

## 📚 Tham khảo
- Requests docs: https://requests.readthedocs.io/
- HTTP status codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
- JSONPlaceholder: https://jsonplaceholder.typicode.com/
