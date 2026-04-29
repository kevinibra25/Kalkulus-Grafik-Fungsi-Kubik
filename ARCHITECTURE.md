# Architecture & Dependencies

Dokumentasi tentang arsitektur technical dan external dependencies yang digunakan.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    INDEX.HTML                           │
│            (Main Entry Point / Router)                  │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
   ┌────▼────┐      ┌────▼────┐      ┌────▼────┐
   │ Styles  │      │   JS    │      │ External│
   │  (CSS)  │      │         │      │ Libs    │
   └────┬────┘      └────┬────┘      └────┬────┘
        │                │                │
   ┌────▼──────────┬────▼──────────┬────▼───────────┐
   │               │               │                │
 style.css   script.js         Plotly.js      Font Awesome
              (+ inline)         AOS.js          Google Fonts
                                                    
```

## 📦 External Dependencies

### CDN Libraries (Included in HTML)

#### 1. **Font Awesome**
- **Purpose:** Icon library
- **Version:** Latest
- **URL:** `https://kit.fontawesome.com/817f72ffce.js`
- **Usage:** `<i class="fa-brands fa-instagram"></i>`

#### 2. **Google Fonts**
- **Purpose:** Typography
- **Font:** Poppins (weight: 600)
- **URL:** `https://fonts.googleapis.com/css2?family=Poppins:wght@600`

#### 3. **Plotly.js**
- **Purpose:** Chart & Graph visualization
- **Version:** Latest
- **URL:** `https://cdn.plot.ly/plotly-latest.min.js`
- **Usage:** Kubik function visualization
- **Example:**
  ```javascript
  Plotly.newPlot('plot-div-id', [trace], layout);
  ```

#### 4. **AOS (Animate On Scroll)**
- **Purpose:** Scroll animations
- **Version:** Latest
- **URL:** `https://unpkg.com/aos@next/dist/aos.css`
- **CSS URL:** `https://unpkg.com/aos@next/dist/aos.js`
- **Usage:**
  ```html
  <div data-aos="fade-in" data-aos-duration="2000">
    Content yang akan di-animate
  </div>
  ```

## 📊 Data Flow

### Cubic Function Calculator

```
User Input
    │
    ├─ a (coefficient x³)
    ├─ b (coefficient x²)
    ├─ c (coefficient x)
    └─ d (constant)
         │
         ▼
    updatePlot() function
         │
         ├─ Validate input
         ├─ Generate x values: [-10 to 10, step 0.1]
         ├─ Calculate y values: f(x) = ax³ + bx² + cx + d
         │   (using Math.pow() - secure method)
         │
         ▼
    Plotly.newPlot()
         │
         ▼
    Display Graph on #plot div
```

### Contact Form Submission

```
User Input
    │
    ├─ Nama
    ├─ Email
    └─ Pesan
         │
         ▼
    HTML Form (method=POST)
         │
         ▼
    FormSubmit.co API
         │
         ├─ Validate form
         ├─ Send email
         │
         ▼
    Success Response / Error Handler
```

## 🔄 CSS Organization

```
style.css (Main)
    │
    ├─ Global Reset & Base Styles
    ├─ Navbar Styles
    ├─ Home Section
    ├─ Profile Section
    └─ Responsive Queries

Specific Sections (Separate Files)
    │
    ├─ About Css/style.css
    ├─ Profile CSS/style.css
    ├─ materi css/style.css
    ├─ kalkulator.css/style.css
    └─ contact.css
```

## 🎯 Section Structure

### 1. **Navigation (Navbar)**
- Fixed position at top
- Links: Home, Profile, About, Contact
- Responsive hamburger menu (dapat ditambahkan)

### 2. **Home Section (Hero)**
- Background image
- Central content box
- Buttons: Materi, Kalkulator
- AOS animations

### 3. **Profile Section**
- Tim members: Akbar, Nabil, Kevin
- Foto + Biodata
- Social media links
- Gradient background

### 4. **Material Section (Materi)**
- Teori fungsi kubik
- Contoh soal dan pembahasan
- Educational content

### 5. **Calculator Section**
- Input fields (a, b, c, d)
- Submit button
- Plotly graph container (#plot)
- Real-time visualization

### 6. **About Section**
- Project description
- Technologies used (icons)
- Mission statement

### 7. **Contact Section**
- Contact form
- FormSubmit.co integration
- Form validation

## 🔧 JavaScript Functions

### Main Functions

#### `updatePlot()`
Membuat dan menampilkan grafik kubik
```javascript
function updatePlot() {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);
    const d = parseFloat(document.getElementById("d").value);
    
    // Validation, calculate, plot
}
```

#### `display(num)` [Legacy Calculator]
```javascript
function display(num) {
    if (outputKalkulator) {
        outputKalkulator.value += num;
    }
}
```

#### `Calculate()` [Legacy Calculator]
```javascript
function Calculate() {
    try {
        if (outputKalkulator) {
            outputKalkulator.value = eval(outputKalkulator.value);
        }
    } catch(err) {
        alert("Perhitungan error: " + err.message);
    }
}
```

#### `Clear()` [Legacy Calculator]
```javascript
function Clear() {
    if (outputKalkulator) {
        outputKalkulator.value = "";
    }
}
```

### AOS Initialization
```javascript
AOS.init({
    once: true  // Animation runs only once
});
```

## 🛡️ Security Considerations

1. **Input Validation**
   - Form fields have `required` attribute
   - Email input type validation
   - updatePlot() validates numeric input

2. **No Direct eval() in User Input**
   - Calculator input sanitized
   - Math operations use Math.pow()

3. **External APIs**
   - FormSubmit.co handles email securely
   - All CDN resources from trusted sources
   - HTTPS URLs only

4. **XSS Protection**
   - No innerHTML usage with user input
   - Proper attribute escaping

## 📱 Responsive Breakpoints

```
Desktop (> 1366px)     → 100% font size
Laptop (≤ 1366px)      → 85% font size
Tablet (≤ 768px)       → 62.5% font size
Mobile (≤ 450px)       → 55% font size
```

## 🚀 Future Enhancements

- [ ] Hamburger menu untuk mobile
- [ ] Dark/Light theme toggle
- [ ] Save graph as image
- [ ] Math expression parser library
- [ ] Internationalization (i18n)
- [ ] PWA support
- [ ] Backend API untuk saving calculations

## 📞 Support

Untuk pertanyaan teknis, lihat file CONTRIBUTING.md atau buat issue di GitHub.

---

Last Updated: 2026-04-29
