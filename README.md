# Siêu Nhí Khám Phá — bộ file ghi đè GitHub Pages (cache v12)

Bản sửa lỗi mất giao diện (CSS): `index.html` là một file tự chứa đầy đủ
CSS inline, tiêu đề và ảnh nhúng sẵn — không phụ thuộc thư mục `assets/`.
16 chủ đề khoa học, 112 thẻ, 96 câu đố, gấu trắng Bắc cực mũm mĩm khăn xanh,
bản đồ khám phá 3D toàn màn hình (chỉ biểu tượng, chạm mới hiện chữ).

Bộ file này dùng để ghi đè lên repo **kham-pha-Bul** đang chạy tại
https://ngoclinhbiology310791-code.github.io/kham-pha-Bul/

## Trong zip có gì (8 file, tất cả nằm ở thư mục gốc)

- `index.html` — app chính tự chứa (CSS + ảnh nhúng sẵn)
- `manifest.json` — khai báo cài đặt PWA
- `sw.js` — service worker, cache `sieu-nhi-kham-pha-v12` (tự xoá cache bản lỗi)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — biểu tượng gấu trắng Bắc cực
- `README.md` — file hướng dẫn này

## Cách ghi đè lên GitHub

1. Giải nén zip này.
2. Mở repo **kham-pha-Bul** trên GitHub → **Add file → Upload files**.
3. Kéo thả **toàn bộ 8 file** trong zip vào (để ở thư mục gốc của repo, không bỏ vào thư mục con), chọn ghi đè các file trùng tên → **Commit changes**.
4. Chờ khoảng 1–2 phút cho GitHub Pages cập nhật.
5. Mở app trên điện thoại, **đóng hẳn app/trang cũ rồi mở lại** để máy nhận bản mới (cache v12). Lần mở đầu có thể cần tải lại một lần nữa.

Tiến độ sao của bé lưu trên máy được giữ nguyên — bản sửa này không đổi dữ liệu đã lưu.

## Nếu vẫn thấy bản cũ / mất giao diện

- Đóng hẳn app, mở lại trang bằng Chrome và kéo xuống để tải lại.
- Vẫn chưa được: xuất file sao lưu ở Góc bố mẹ trước, rồi Chrome → menu ⋮ → Cài đặt → Quyền riêng tư → Xoá dữ liệu duyệt web, mở lại link app và khôi phục sao lưu nếu cần.
