# 📋 Garap Tugas - Task Management Application

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15.1.3-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</div>

<br />

<p align="center">
  Aplikasi manajemen tugas modern yang membantu Anda mengelola tugas harian dengan mudah dan efisien.
</p>

<p align="center">
  <a href="#-fitur">Fitur</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-instalasi">Instalasi</a> •
  <a href="#-screenshot">Screenshot</a> •
  <a href="#-demo">Demo</a>
</p>

---

## ✨ Fitur

- 🔐 **Authentication System** - Login dan registrasi pengguna
- ➕ **CRUD Operations** - Tambah, edit, dan hapus tugas
- ✅ **Task Completion** - Tandai tugas sebagai selesai/belum selesai
- 🎯 **Priority Levels** - Atur prioritas tugas (Low, Medium, High)
- 🔍 **Search & Filter** - Cari dan filter tugas berdasarkan status
- 💾 **LocalStorage Persistence** - Data tersimpan di browser
- 📱 **Responsive Design** - Tampilan optimal di semua perangkat
- 🎨 **Modern UI/UX** - Interface yang clean dan user-friendly

---

## 🛠️ Tech Stack

**Frontend:**
- [Next.js 15](https://nextjs.org/) - React Framework
- [React 19](https://react.dev/) - UI Library
- [Tailwind CSS 3.4](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icon Library

**State Management:**
- React Hooks (useState, useEffect)
- LocalStorage API

**Development Tools:**
- ESLint - Code Linting
- PostCSS - CSS Processing

---

## 📦 Instalasi

### Prerequisites

Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [Git](https://git-scm.com/)

### Clone Repository

```bash
git clone https://github.com/pahleviii/garap-tugas.git
cd garap-tugas
Install Dependencies
bash
npm install
Run Development Server
bash
npm run dev
Buka http://localhost:3000 di browser Anda.

Build untuk Production
bash
npm run build
npm start
📸 Screenshot
Login Page
Login Page

Dashboard
Dashboard

Register Page
Register

🚀 Demo
🔗 Live Demo: https://garap-tugas.vercel.app (Coming Soon)

📁 Struktur Project
text
garap-tugas/
├── public/              # Static assets
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── login/      # Login page
│   │   ├── register/   # Register page
│   │   ├── dashboard/  # Dashboard page
│   │   ├── layout.js   # Root layout
│   │   └── page.js     # Home page
│   ├── components/     # React components
│   │   ├── ui/         # Reusable UI components
│   │   └── features/   # Feature-specific components
│   └── lib/            # Utilities & helpers
├── tailwind.config.js  # Tailwind configuration
├── postcss.config.js   # PostCSS configuration
└── package.json        # Dependencies
💡 Cara Penggunaan
Registrasi Akun

Buka halaman register

Isi nama lengkap, email, dan password

Klik tombol "Daftar"

Login

Masukkan email dan password

Klik tombol "Masuk"

Tambah Tugas

Di dashboard, isi task description

Pilih priority level

Klik tombol "Tambah"

Kelola Tugas

Centang checkbox untuk menandai selesai

Klik icon edit untuk mengubah tugas

Klik icon trash untuk menghapus

Filter & Search

Gunakan pills untuk filter (Semua/Aktif/Selesai)

Gunakan search bar untuk mencari tugas

🎯 Roadmap
 Database integration (PostgreSQL/MongoDB)

 User authentication dengan NextAuth.js

 Due date & time reminder

 Task categories/tags

 Dark mode support

 Export tasks to PDF

 Mobile app (React Native)

🤝 Contributing
Contributions, issues, dan feature requests sangat diterima!

Fork repository ini

Buat branch baru (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add some AmazingFeature')

Push ke branch (git push origin feature/AmazingFeature)

Buat Pull Request

📄 License
Project ini menggunakan lisensi MIT. Lihat file LICENSE untuk detail.

👨‍💻 Author
Pahlevii

GitHub: @pahleviii

LinkedIn: Your LinkedIn (Update link ini)

🙏 Acknowledgments
Design inspiration dari modern task management apps

Icons by Lucide Icons

UI Framework by Tailwind CSS

<div align="center"> <p>⭐ Jika project ini membantu, berikan star ya! ⭐</p> <p>Made with ❤️ by Pahlevii</p> </div> ```
