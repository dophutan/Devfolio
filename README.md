# CV cá nhân của TanDP

CV trực tuyến của TanDP, Frontend Developer. Trang trình bày kinh nghiệm làm việc, kỹ năng, học vấn, các dự án đã tham gia và thông tin liên hệ.

## ✨ Tính năng

- 🎨 **Thiết kế hiện đại** với Tailwind CSS
- 🌙 **Dark Mode** với toggle button mượt mà
- 📱 **Responsive** trên mọi thiết bị
- ⚡ **Performance tối ưu** với TypeScript
- 🎭 **Animations** đẹp mắt và mượt mà
- 📊 **Dynamic content** từ JSON file
- 🔄 **Smooth scrolling** và floating buttons

## 🛠️ Công nghệ sử dụng

- **HTML5** - Cấu trúc trang web
- **CSS3** - Styling và animations
- **TypeScript** - Logic và functionality
- **Tailwind CSS** - Utility-first CSS framework
- **JSON** - Data management

## 📁 Cấu trúc project

```
Devfolio/
├── index.html              # Trang chính
├── styles.css               # CSS styles và animations
├── script.ts               # TypeScript source code
├── script.js               # JavaScript được tạo từ TypeScript
├── translations.js         # Bản dịch và dữ liệu đi kèm cho file://
├── tailwind.input.css      # Đầu vào Tailwind CLI
├── tailwind.css            # CSS Tailwind tạo khi build
├── data.json               # Dữ liệu CV
├── tsconfig.json           # TypeScript configuration
├── package.json            # Project dependencies
├── README.md               # Project documentation
└── img/                    # Images folder
    ├── avarta.jpg
    ├── logo.png
    ├── project_1.jpg
    ├── project_2.jpg
    └── project_3.jpg
```

## 🚀 Cách sử dụng

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Build JavaScript, bản dịch và CSS

```bash
npm run build
```

### 3. Chạy development server

```bash
npm run dev
```

### 4. Mở trình duyệt

Truy cập `http://localhost:8000/`. Có thể mở trực tiếp `index.html` sau khi build. Khi đó trang dùng bản dữ liệu đi kèm được tạo từ `data.json`.

## 🔧 Development

### Watch mode (tự động compile khi có thay đổi)

```bash
npm run watch
# Chạy ở terminal khác khi chỉnh utility Tailwind
npm run watch:css
```

Chạy lại `npm run build` sau khi sửa bản dịch hoặc cần cập nhật dữ liệu dùng khi mở trực tiếp tệp HTML.

### Cập nhật data

Chỉnh sửa file `data.json` để thay đổi nội dung CV:

- Thông tin cá nhân
- Skills
- Projects
- Contact information
- Bản dịch VI/EN trong `translations`

Chỉ điền `user.email`, `user.phone`, `user.github` và `user.linkedin` khi kênh đã được duyệt công khai. Dùng URL HTTPS đầy đủ cho GitHub và LinkedIn. Điền `projects[].link` khi có đích công khai cho thẻ dự án.

### Customize styles

- Chỉnh sửa `styles.css` để thay đổi giao diện
- Cập nhật CSS variables để thay đổi color scheme
- Thêm animations mới

## 🎨 Color Scheme

### Light Mode

- Primary: `#74512D` (Nâu)
- Secondary: `#F8F4E1` (Kem)
- Accent: `#FEBA17` (Cam)
- Text: `#4E1F00` (Nâu đậm)

### Dark Mode

- Primary: `#2D1B0F` (Nâu đậm)
- Secondary: `#1A1A1A` (Xám đen)
- Accent: `#FFD700` (Vàng)
- Text: `#E5E5E5` (Trắng nhạt)

## 📱 Responsive Design

Website được thiết kế responsive với breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎭 Animations

- **Fade In/Up**: Elements xuất hiện từ dưới lên
- **Hover Effects**: Scale và color transitions
- **Dark Mode Toggle**: 360° rotation với bounce
- **Scroll to Top**: Floating button với pulse effect
- **Smooth Scrolling**: Mượt mà khi navigate

## 🔄 Dark Mode

- **Toggle Button**: Góc trên bên phải
- **Persistence**: Lưu preference trong localStorage
- **Smooth Transitions**: 0.3s cho tất cả color changes
- **Icon Switching**: Sun/Moon icons với animation

## 📊 Dynamic Content

Website tự động load content từ `data.json`:

- User information
- Skills list
- Projects với images và tech stack
- Contact details

## 🚀 Performance

- **TypeScript**: Type safety và better development experience
- **CSS Variables**: Dynamic theming
- **Optimized Images**: Responsive và lazy loading
- **CSS tĩnh**: Tailwind CLI tạo `tailwind.css` trong bước build, trang phục vụ CSS cùng nguồn

## 📝 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 👨‍💻 Author

**TanDP** - Full Stack Developer

---

⭐ Nếu bạn thích project này, hãy cho một star nhé!
