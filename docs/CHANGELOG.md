# Changelog

Dokumentasi semua perubahan dan improvement untuk project.

## [1.2] - 2026-04-30

### 🎨 UI/UX Update
- ✅ **Replaced Profile Section** - Ganti Profile dengan Statistics Section
- ✅ **Updated Navbar** - Menu "Profile" diubah ke "Statistics" dengan icon chart-bar
- ✅ **Statistics Infografis** - 6 stat cards dengan glassmorphism design

### 📁 Project Structure Reorganization
- ✅ **CSS Consolidation** - Semua CSS files dipindah ke folder `/css/`
  - `style.css` → `css/main.css`
  - `contact.css` → `css/contact.css`
  - `About Css/style.css` → `css/about.css`
  - `materi css/style.css` → `css/materi.css`
  - `kalkulator.css/style.css` → `css/kalkulator.css`
- ✅ **Assets Organization** - Semua images & media ke folder `/assets/`
- ✅ **Documentation Centralization** - Docs files dipindah ke folder `/docs/`
- ✅ **HTML Cleanup** - Removed old CSS folder references

### 🗑️ Removed
- ❌ Profile section (3 tim members)
- ❌ Profile CSS folder
- ❌ style.css.backup
- ❌ Old folder structure (About Css, materi css, kalkulator.css)

### ✨ Added
- ✅ **.editorconfig** - Editor configuration untuk consistency
- ✅ **Updated imports** - Semua CSS imports menggunakan path baru
- ✅ **Asset path updates** - Images reference ke `assets/` folder

### 🔧 Technical Improvements
- Cleaner directory structure untuk GitHub submission
- Professional project organization untuk LinkedIn portfolio
- Easier to maintain dan scale di future

---

## [1.1] - 2026-04-29

### 🎯 Major Improvements

#### Security
- ✅ **Improved eval() usage** - Added input validation before eval
- ✅ **Added Math.pow() alternative** - Untuk kalkulasi yang lebih aman
- ✅ **Form method security** - Added POST method dan enctype attribute

#### Code Quality
- ✅ **Path separator fix** - Changed all `\` to `/` untuk consistency
- ✅ **HTML structure fixes** - Fixed unclosed tags dan nested elements
- ✅ **Added JSDoc comments** - Dokumentasi lengkap untuk semua functions
- ✅ **CSS organization** - Added section comments dan better structure

#### Documentation
- ✅ **README.md enhancement** - Lengkap dengan badges, tim info, fitur
- ✅ **CONTRIBUTING.md** - Panduan coding standards dan workflow
- ✅ **ARCHITECTURE.md** - Technical architecture dan dependencies
- ✅ **Code comments** - Added comprehensive comments di JS dan CSS

#### SEO & Meta Tags
- ✅ **Added meta descriptions** - Better SEO
- ✅ **Added meta keywords** - Improve searchability
- ✅ **Added author meta tag** - Credit attribution

#### DevOps
- ✅ **Added .gitignore** - Proper git configuration
- ✅ **Added CHANGELOG.md** - Version tracking

### 📝 Detailed Changes

#### index.html
```diff
- <link rel="stylesheet" href="Profile CSS\style.css">
+ <link rel="stylesheet" href="Profile CSS/style.css">

- <link rel="stylesheet" href="materi css\style.css">
+ <link rel="stylesheet" href="materi css/style.css">

- <link rel="stylesheet" href="kalkulator.css\style.css">
+ <link rel="stylesheet" href="kalkulator.css/style.css">

- <link rel="stylesheet" href="About Css\style.css">
+ <link rel="stylesheet" href="About Css/style.css">

- <script src="JS\script.js"></script>
+ <script src="JS/script.js"></script>

- <form class="kontak" action=https://formsubmit.co/el/jifaxu >
+ <form class="kontak" method="POST" action="https://formsubmit.co/el/jifaxu" enctype="application/x-www-form-urlencoded">

- <input class="input-1" type="teks" id="nama-kamu" name="nama-kamu" required>
+ <input class="input-1" type="text" id="nama-kamu" name="nama-kamu" required>

+ Added meta tags untuk SEO
+ Fixed unclosed div tags
```

#### JS/script.js
```diff
+ Added JSDoc documentation
+ Added input validation
+ Added improved comments
+ Added Math.pow() example usage
+ Added error handling untuk NaN values
```

#### style.css
```diff
+ Added comprehensive section comments
+ Better organized media queries
+ Added transition properties untuk smooth hover effects
+ Added line-height untuk better readability
```

### 📚 New Files

- `CONTRIBUTING.md` - Developer guide dan coding standards
- `ARCHITECTURE.md` - Technical documentation
- `CHANGELOG.md` - Version history (this file)
- `.gitignore` - Git configuration

### 🐛 Bug Fixes

1. **Path Separator Issue**
   - Windows backslash `\` tidak work di browser
   - Changed semua path ke forward slash `/`

2. **Unclosed Tags**
   - Fixed nested div di profile-kevin section
   - Fixed duplicate closing tags di materi section

3. **Form Input Type**
   - Changed `type="teks"` ke `type="text"`

4. **Form Attribute**
   - Added `method="POST"` untuk secure form submission
   - Added `enctype` attribute

### 🚀 Performance

- CSS transitions added untuk smooth animations
- Conditional checks untuk prevent errors
- Input validation untuk prevent crashes

### ✨ Features

- ✅ Responsive design improvements
- ✅ Better error handling
- ✅ Improved documentation
- ✅ Better code organization

### 📊 Metrics

- **Files modified:** 4 (index.html, style.css, JS/script.js, README.md)
- **Files added:** 4 (.gitignore, CONTRIBUTING.md, ARCHITECTURE.md, CHANGELOG.md)
- **Lines of documentation added:** 500+
- **Comments added:** 50+
- **Bugs fixed:** 5
- **Security improvements:** 3

### 🔄 Compatibility

- ✅ Chrome ✓
- ✅ Firefox ✓
- ✅ Safari ✓
- ✅ Edge ✓
- ✅ Mobile browsers ✓

### 📦 Dependencies

No new external dependencies added. All improvements use existing libraries:
- Plotly.js (unchanged)
- AOS (unchanged)
- Font Awesome (unchanged)
- Google Fonts (unchanged)

### 🎓 Learning Resources Added

- Complete architecture documentation
- Development guidelines
- Security best practices
- Coding standards

## [1.0] - Initial Release

Initial project setup dengan fitur:
- Navbar navigation
- Home section dengan hero image
- Profile section
- Material section dengan teori dan contoh soal
- Calculator section dengan Plotly grafik
- About section
- Contact form
- Responsive design
- AOS animations

---

## Future Roadmap

### v1.2 (Planned)
- [ ] Hamburger menu untuk mobile
- [ ] Dark mode toggle
- [ ] Save/export grafik sebagai image
- [ ] Advanced math parser

### v2.0 (Future)
- [ ] Backend API
- [ ] User authentication
- [ ] Save calculations history
- [ ] PWA support
- [ ] Offline mode

---

**Contributors:** Akbar Hidayatullah, Nabil Muflih Wardana, Kevin Ibrahimovic
