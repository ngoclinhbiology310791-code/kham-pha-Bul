# Siêu Nhí Khám Phá — bộ file ghi đè GitHub Pages (cache v5)

Bản mới: 16 chủ đề khoa học, 112 thẻ, gấu trắng Bắc cực mũm mĩm khăn xanh.
Bộ file này dùng để ghi đè lên repo **kham-pha-Bul** đang chạy tại
https://ngoclinhbiology310791-code.github.io/kham-pha-Bul/

## Trong zip có gì (tất cả nằm ở thư mục gốc)

- `index.html` — app chính (bản mới nhất)
- `manifest.json` — khai báo cài đặt PWA
- `sw.js` — service worker, cache `sieu-nhi-kham-pha-v5` (tự xoá cache cũ)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — biểu tượng gấu trắng Bắc cực
- `README.md` — file hướng dẫn này

## Cách ghi đè lên GitHub

1. Giải nén zip này.
2. Mở repo **kham-pha-Bul** trên GitHub → **Add file → Upload files**.
3. Kéo thả **toàn bộ file** trong zip vào (để ở thư mục gốc của repo, không bỏ vào thư mục con), chọn ghi đè các file trùng tên → **Commit changes**.
4. Chờ khoảng 1–2 phút cho GitHub Pages cập nhật.
5. Mở app trên điện thoại, **đóng hẳn app/trang cũ rồi mở lại** để máy nhận bản mới (cache v5). Lần mở đầu có thể cần tải lại một lần nữa.

## Nếu vẫn thấy bản cũ

- Đóng hẳn app, mở lại trang bằng Chrome và kéo xuống để tải lại.
- Vẫn chưa được: Chrome → menu ⋮ → Cài đặt → Quyền riêng tư → Xoá dữ liệu duyệt web, hoặc vào Cài đặt điện thoại → Ứng dụng → Chrome → Lưu trữ → Xoá bộ nhớ đệm, rồi mở lại link app. (Tiến độ sao của bé lưu trên máy có thể mất nếu xoá dữ liệu trang — nên xuất file sao lưu ở Góc bố mẹ trước khi xoá.)

## Cần test trên điện thoại Android của Linh

- Nút/hộp thoại cài app (beforeinstallprompt) và biểu tượng gấu trắng trên màn hình chính.
- Giọng đọc tiếng Việt (TTS) khi bấm nghe.
- Mở lại khi không có mạng (offline) sau lần mở đầu.

## Quay lại bản cũ nếu có lỗi

Bản cũ v4 vẫn được giữ nguyên ở gói `sieu-nhi-kham-pha-pwa-v4.zip` — ghi đè lại bằng các file trong gói đó là quay về bản trước.
