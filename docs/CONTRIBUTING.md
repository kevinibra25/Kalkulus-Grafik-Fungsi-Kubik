# Contributing Guide - Project Kalkulus

Panduan untuk developer yang ingin berkontribusi atau melanjutkan project ini.

## 📝 Peraturan Coding

### HTML
- Gunakan forward slash `/` untuk path relatif (bukan backslash `\`)
- Semua path CSS dan JS harus menggunakan forward slash
- Tutup semua tag dengan benar (jangan ada tag yang tidak tertutup)
- Selalu tambahkan `rel` attribute pada link tag
- Gunakan semantic HTML elements (section, header, nav, main, article, etc)

```html
<!-- ✅ BENAR -->
<link rel="stylesheet" href="styles/main.css">
<section id="profile">
    <h2>Profile</h2>
</section>

<!-- ❌ SALAH -->
<link rel="stylesheet" href="styles\main.css">
<div id="profile">
```

### CSS
- Tambahkan komentar untuk setiap section utama
- Gunakan class names yang deskriptif dan lowercase dengan dash separator
- Organize styles: Global → Components → Responsive
- Gunakan CSS variables untuk colors dan fonts (jika memungkinkan)

```css
/* ===== SECTION NAME ===== */
.component-name {
    /* properties */
    transition: all 0.3s ease;
}

.component-name:hover {
    /* hover state */
}
```

### JavaScript
- Gunakan `const` dan `let` (jangan gunakan `var`)
- Tambahkan JSDoc comments untuk setiap function
- JANGAN gunakan `eval()` - sangat berbahaya untuk security
- Validate semua user input sebelum diproses
- Gunakan `Math.pow()` untuk operasi pangkat bukan eval

```javascript
/**
 * Deskripsi function
 * @param {type} paramName - Penjelasan parameter
 * @returns {type} Penjelasan return value
 */
function myFunction(paramName) {
    // Implementation
}
```

## 🔒 Security Best Practices

1. **Jangan gunakan eval()**
   - eval() bisa digunakan untuk XSS attacks
   - Gunakan math parser library atau Math methods

2. **Input Validation**
   - Selalu validasi input dari user
   - Gunakan regex untuk whitelist allowed characters

3. **Form Security**
   - Gunakan `method="POST"` untuk form
   - Tambahkan CSRF protection (jika menggunakan backend)
   - Validate di backend (jangan hanya client-side)

## 📂 Struktur File

```
project/
├── index.html              # Main HTML file
├── style.css               # Main CSS stylesheet
├── README.md               # Project documentation
├── CONTRIBUTING.md         # File ini
├── .gitignore             # Git ignore rules
├── JS/
│   └── script.js          # Main JavaScript
├── About Css/
│   └── style.css          # About section styles
├── Profile CSS/
│   └── style.css          # Profile section styles
├── materi css/
│   └── style.css          # Material section styles
├── kalkulator.css/
│   └── style.css          # Calculator section styles
└── [images, gifs, etc]    # Asset files
```

## 🚀 Workflow Development

1. **Setup**
   ```bash
   git clone <repo>
   cd Project-Kalkulus-Grafik-Fungsi-Kubik
   ```

2. **Development**
   - Buat branch baru untuk feature/fix
   - Ikuti coding style guide
   - Test di berbagai browser (Chrome, Firefox, Safari, Edge)
   - Test responsive di mobile, tablet, desktop

3. **Commit Messages**
   ```
   feat: Add new feature description
   fix: Fix bug description
   docs: Update documentation
   style: Fix code formatting
   refactor: Reorganize code structure
   ```

4. **Pull Request**
   - Jelaskan perubahan yang dibuat
   - Reference issue yang relevan
   - Screenshot untuk UI changes

## 🧪 Testing Checklist

Sebelum push/commit, pastikan:

- [ ] Semua path menggunakan forward slash `/`
- [ ] Tidak ada console errors atau warnings
- [ ] Form berfungsi dengan baik
- [ ] Grafik kubik berhasil ditampilkan
- [ ] Responsive di mobile (max-width: 450px)
- [ ] Responsive di tablet (max-width: 768px)
- [ ] Responsive di desktop (max-width: 1366px)
- [ ] Semua link internal berfungsi
- [ ] Images dan assets ter-load dengan baik
- [ ] Animation smooth tanpa lag
- [ ] Contact form berfungsi

## 🐛 Common Issues & Solutions

### Masalah: Grafik tidak muncul
**Solusi:** 
- Pastikan Plotly.js library ter-load di head
- Check console untuk error messages
- Pastikan semua input valid (angka)

### Masalah: Path tidak ditemukan
**Solusi:**
- Gunakan forward slash `/` bukan backslash `\`
- Path relatif harus dari folder root

### Masalah: CSS tidak ter-apply
**Solusi:**
- Reload page (Ctrl+Shift+R atau Cmd+Shift+R)
- Check path di link tag
- Pastikan CSS file tidak error

## 📚 Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [Plotly.js Docs](https://plotly.com/javascript/)
- [AOS Library](https://michalsnik.github.io/aos/)
- [FormSubmit](https://formsubmit.co/)

## 💬 Questions or Issues?

Buat issue baru di GitHub dengan deskripsi yang jelas dan langkah-langkah untuk reproduce.

---

**Happy Coding! 🎉**
